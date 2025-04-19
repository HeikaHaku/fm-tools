import { parse } from 'acorn';
import { simple } from 'acorn-walk';
import { Script } from 'vm';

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
 */
export function validateFormulaSyntax(formula: string): void {
  let ast;

  try {
    ast = parse(`(${formula})`, { ecmaVersion: 'latest' });
  } catch (err) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: `Formula failed to parse: ${(err as Error).message}`,
    });
  }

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
 * @param formula - The validated function string
 * @param dummyInput - Dummy input to test the formula with (e.g. [1, 2])
 */
export function validateFormulaExecution(
  formula: string,
  name: string,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  dummyInput: any[] = [1, 2],
): void {
  try {
    const script = new Script(`${formula}; ${name}(...args)`);

    script.runInNewContext({ args: dummyInput }, { timeout: 200 });
  } catch (err) {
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
 * @param name - The name of the formula (for error messages)
 */
export function validateFormula(formula: string, name: string): void {
  // Validate syntax
  validateFormulaSyntax(formula);

  // Validate execution
  validateFormulaExecution(formula, name);
}

/**
 * Safely runs a stored JavaScript formula string in an isolated context.
 * @param formula - The formula to run
 * @param name - The name of the formula (for error messages)
 * @param args - The arguments to pass to the formula
 * @returns The result of the formula execution
 */
export function runFormula<T = unknown>(
  formula: string,
  name: string,
  args: unknown[],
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
