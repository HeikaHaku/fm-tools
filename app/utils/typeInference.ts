import type * as t from '@babel/types';
import generate from '@babel/generator';
import { packages as Babel } from '@babel/standalone';
import { parse } from '@babel/parser';

const traverse = Babel.traverse.default;

function getParamName(
  param: t.Identifier | t.AssignmentPattern | t.RestElement,
): string {
  if (param.type === 'Identifier') return param.name;
  if (param.type === 'RestElement' && param.argument.type === 'Identifier')
    return `...${param.argument.name}`;
  if (param.type === 'AssignmentPattern' && param.left.type === 'Identifier')
    return param.left.name;
  return 'arg';
}

function getDefaultValue(
  param: t.Identifier | t.AssignmentPattern | t.RestElement,
): string | null {
  if (param.type === 'AssignmentPattern') return generate(param.right).code;
  return null;
}

function inferTypeFromValue(value: unknown): string {
  if (value === null) return 'any';

  if (Array.isArray(value)) {
    if (value.length === 0) return 'any[]';
    return `${inferTypeFromValue(value[0])}[]`;
  }

  if (typeof value === 'object') {
    const entries = Object.entries(value as Record<string, unknown>)
      .map(([key, val]) => `${key}: ${inferTypeFromValue(val)}`)
      .join('; ');
    return `{ ${entries} }`;
  }

  return typeof value;
}

export function getTypedParameterList(
  code: Formula['formula'],
  testData: unknown[],
): string {
  const ast = parse(code, { sourceType: 'module', plugins: ['typescript'] });

  let params: (t.Identifier | t.AssignmentPattern | t.RestElement)[] = [];

  traverse(ast, {
    FunctionDeclaration(path) {
      params = path.node.params as (
        | t.Identifier
        | t.AssignmentPattern
        | t.RestElement
      )[];
      path.stop(); // Stop traversing after finding the first function declaration
    },
  });

  const sample = testData.find(Boolean);

  const args = Array.isArray(sample) ? sample : sample ? [sample] : [];

  return params
    .map((param, index) => {
      const name = getParamName(param);
      let defaultValue = getDefaultValue(param);

      let type = 'any';
      if (
        param.type === 'RestElement' &&
        param.argument.type === 'Identifier'
      ) {
        const val = args[index];
        type = `${inferTypeFromValue(val)}[]`;
        defaultValue = null;
      } else if (param.type === 'AssignmentPattern' && param.right)
        try {
          // Intentionally using eval() here for accurate type inference of default values.
          // Input is restricted to admin-only usage and runs in the user's own browser.
          const evaluated = eval(`(${generate(param.right).code})`);
          type = inferTypeFromValue(evaluated);
        } catch {
          type = 'any';
        }
      else if (args.length) type = inferTypeFromValue(args[index]);

      const typedParam = `${name}: ${type}`;
      return defaultValue ? `${typedParam} = ${defaultValue}` : typedParam;
    })
    .join(', ');
}
