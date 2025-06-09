import { parse } from 'acorn';
import { simple } from 'acorn-walk';
import { Script, createContext } from 'vm';
import { isEqual } from 'lodash-es';

/**
 * Identifiers that should never appear in a formula
 */
const DISALLOWED_IDENTIFIERS = new Set([
  'require',
  'process',
  'global',
  'window',
  'document',
  'Function',
  'eval',
  'module',
  'exports',
  'globalThis',
  'self',
]);

/**
 * Node types that should never appear in a formula
 * These are typically control flow statements that can lead to infinite loops or other issues
 */
// Doesn't seem needed with the simple call?
// const DISALLOWED_NODE_TYPES = new Set([
//   'WhileStatement',
//   'DoWhileStatement',
//   'WithStatement',
//   'TryStatement',
// ]);

/**
 * Parses and validates the formula AST.
 * Throws if the formula contains disallowed syntax or access to dangerous globals.
 * @param formula - The function string to validate (e.g. '(x, y) => x + y').
 * @throws {Error} If the formula syntax is invalid or contains disallowed identifiers
 * @throws {Error} If the formula contains disallowed node types or syntax
 * @throws {Error} If the formula name is invalid or disallowed
 * @throws {Error} If the formula fails to parse
 * @throws {Error} If the formula contains disallowed import/export statements
 * @throws {Error} If the formula contains disallowed control flow statements
 * @throws {Error} If the formula contains disallowed identifiers
 * @throws {Error} If the formula contains disallowed import expressions
 * @throws {Error} If the formula contains disallowed export declarations
 * @throws {Error} If the formula contains disallowed while/do-while statements
 * @throws {Error} If the formula contains disallowed with statements
 * @throws {Error} If the formula contains disallowed try-catch statements
 */
export function validateFormulaSyntax(formula: Formula): void {
  let ast;

  try {
    // formula.formula should always be a named function string, not an arrow function
    // e.g. 'function myFormula(x, y) { return x + y; }'
    ast = parse(formula.formula, {
      ecmaVersion: 'latest',
      sourceType: 'script',
    });
  } catch (err) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: `Formula failed to parse "${formula.name}": ${(err as Error).message}`,
    });
  }

  // Validate the formula name and ensure it doesn't contain disallowed identifiers
  // Name is reflected from the formula string,
  // so formula.name should always equal function name()
  const VALID_NAME = /^[a-zA-Z_$][a-zA-Z0-9_$]*$/;
  if (
    !VALID_NAME.test(formula.name) ||
    DISALLOWED_IDENTIFIERS.has(formula.name)
  )
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: `Formula name "${formula.name}" is invalid or disallowed.`,
    });

  simple(ast, {
    Identifier(node) {
      if (DISALLOWED_IDENTIFIERS.has(node.name))
        throw createError({
          statusCode: 400,
          statusMessage: 'Bad Request',
          message: `Formula contains disallowed identifier: ${node.name}`,
        });
    },
    ImportDeclaration() {
      throw createError({
        statusCode: 400,
        statusMessage: 'Bad Request',
        message: 'Formula contains disallowed import statement',
      });
    },
    ImportExpression() {
      throw createError({
        statusCode: 400,
        statusMessage: 'Bad Request',
        message: 'Formula contains disallowed import statement',
      });
    },
    ExportNamedDeclaration() {
      throw createError({
        statusCode: 400,
        statusMessage: 'Bad Request',
        message: 'Formula contains disallowed export statement',
      });
    },
    ExportDefaultDeclaration() {
      throw createError({
        statusCode: 400,
        statusMessage: 'Bad Request',
        message: 'Formula contains disallowed export statement',
      });
    },
    ExportAllDeclaration() {
      throw createError({
        statusCode: 400,
        statusMessage: 'Bad Request',
        message: 'Formula contains disallowed export statement',
      });
    },
    WhileStatement() {
      throw createError({
        statusCode: 400,
        statusMessage: 'Bad Request',
        message: 'Formula contains disallowed while statement',
      });
    },
    DoWhileStatement() {
      throw createError({
        statusCode: 400,
        statusMessage: 'Bad Request',
        message: 'Formula contains disallowed do-while statement',
      });
    },
    WithStatement() {
      throw createError({
        statusCode: 400,
        statusMessage: 'Bad Request',
        message: 'Formula contains disallowed with statement',
      });
    },
    TryStatement() {
      throw createError({
        statusCode: 400,
        statusMessage: 'Bad Request',
        message: 'Formula contains disallowed try-catch statement',
      });
    },
  });
}

/**
 * Runs the formula once with dummy input to ensure it works as expected.
 * @param formula - The validated function to validate
 * @throws {Error} If the formula fails to execute or returns unexpected results
 */
export function validateFormulaExecution(formula: Formula): void {
  try {
    // This should never be run on its own normally, so the name should be safe
    // as it is validated in the syntax check
    const script = new Script(`${formula.formula};\n${formula.name}(...args)`);

    if (
      !formula.testData ||
      !Array.isArray(formula.testData) ||
      !formula.result ||
      !Array.isArray(formula.result)
    )
      throw createError({
        statusCode: 400,
        statusMessage: 'Bad Request',
        message: `Formula "${formula.name}" must have valid testData and result arrays.`,
      });

    if (formula.testData.length !== formula.result.length)
      throw createError({
        statusCode: 400,
        statusMessage: 'Bad Request',
        message: `Formula "${formula.name}" testData and result arrays must have the same length.`,
      });

    if (formula.testData.length === 0)
      throw createError({
        statusCode: 400,
        statusMessage: 'Bad Request',
        message: `Formula "${formula.name}" must have at least one test case.`,
      });

    formula.testData.forEach((data, index) => {
      const test = Array.isArray(data) ? data : [data];

      const sandbox = {
        args: test,
        Math,
        Number,
        String,
        Boolean,
        Object,
        Array,
      };
      const context = createContext(sandbox, {
        codeGeneration: { strings: false, wasm: false },
      });
      const result = script.runInContext(context, { timeout: 200 });

      if (!isEqual(result, formula.result[index])) {
        throw createError({
          statusCode: 400,
          statusMessage: 'Bad Request',
          message: `Formula "${formula.name}" test case ${index + 1}\nInput: ${JSON.stringify(test)} returned unexpected result: ${JSON.stringify(result)}. Expected: ${JSON.stringify(formula.result[index])}`,
        });
      }
    });
  } catch (err) {
    // Re-throw if it's already a properly formatted error
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    if ((err as any).statusCode) {
      throw err;
    }
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: `Formula failed during test execution: ${(err as Error).message}`,
    });
  }
}

/**
 * Combined formula validation:
 * - Syntax checked with Acorn
 * - Optionally executed safely with Node vm
 * @param formula - The function string to validate
 * @throws {Error} If the formula is invalid or fails execution
 */
export function validateFormula(formula: Formula): void {
  // Validate syntax
  validateFormulaSyntax(formula);

  // Validate execution
  validateFormulaExecution(formula);
}

/**
 * Safely runs a stored JavaScript formula string in an isolated context.
 * @param formula - The formula to run
 * @param name - The name of the formula (for error messages)
 * @param args - The arguments to pass to the formula
 * @returns The result of the formula execution
 */
export function runFormula<T = number>(
  formula: string,
  name: string,
  args: T[],
): T {
  try {
    const script = new Script(`${formula}; ${name}(...args)`);

    return script.runInNewContext({ args }, { timeout: 200 }) as T;
  } catch (err) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Formula Execution Error',
      message: `Formula "${name}" failed during execution: ${(err as Error).message}`,
    });
  }
}
