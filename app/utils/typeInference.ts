import type * as t from '@babel/types';
import generate from '@babel/generator';
import { packages as Babel } from '@babel/standalone';
import { parse } from '@babel/parser';

// Would love to use `@babel/traverse` directly, but it fails at runtime
// Also would love to do import { traverse } from `@babel/standalone`, but it's not exported.
// It's only part of packages, which *is* exported, meaning I need to import packages
// and then access traverse from it.
// Annoying, but it works.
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

    // Special case: array of objects with similar keys
    const allObjects = value.every(
      (v) => typeof v === 'object' && v !== null && !Array.isArray(v),
    );

    if (allObjects) {
      const merged: Record<string, Set<string>> = {};

      for (const obj of value as Record<string, unknown>[]) {
        for (const [key, val] of Object.entries(obj)) {
          if (!merged[key]) merged[key] = new Set();
          merged[key].add(inferTypeFromValue(val));
        }
      }

      const entries = Object.entries(merged)
        .map(([key, types]) => `${key}: ${[...types].join(' | ')}`)
        .join('; ');

      return `{ ${entries} }[]`;
    }

    const types = new Set(value.map((v) => inferTypeFromValue(v)));
    if (types.size === 1) return `${[...types][0]}[]`;
    else return `(${[...types].join(' | ')})[]`;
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
  try {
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

    // All test data should be truthy, as the formulas are used to calculate
    // an additive value. If ever that changes, the following logic should be adjusted.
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
          // Collect rest parameters as an array
          const restArgs = args.slice(index);
          if (restArgs.length > 0) type = inferTypeFromValue(restArgs);
          else type = 'any[]';
          defaultValue = null;
        } else if (param.type === 'AssignmentPattern' && param.right)
          try {
            // Only accept JSON-serializable values
            type = inferTypeFromValue(JSON.parse(generate(param.right).code));
          } catch {
            type = 'any';
          }
        else if (index < args.length) type = inferTypeFromValue(args[index]);

        const typedParam = `${name}: ${type}`;
        return defaultValue ? `${typedParam} = ${defaultValue}` : typedParam;
      })
      .join(', ');
  } catch (error) {
    console.error('Error parsing formula code:', error);
    throw new Error('Invalid formula code');
  }
}
