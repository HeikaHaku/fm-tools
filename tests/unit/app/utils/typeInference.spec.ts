import { describe, expect, it, vi } from 'vitest';

describe('Type Inference Utility', () => {
  it('should handle default values in parameters', () => {
    const code = `
      function exampleFunction(param1 = 10, param2) {
        return param1 + param2;
      }
    `;
    const testData = [[undefined, 5]];
    const result = getTypedParameterList(code, testData);
    expect(result).toBe('param1: number = 10, param2: number');
  });

  it('should infer types from test data', () => {
    const code = `
      function exampleFunction(param1, param2) {
        return param1 + param2;
      }
    `;
    const testData = [
      [1, 'test'],
      [2, 'example'],
    ];
    const result = getTypedParameterList(code, testData);
    expect(result).toBe('param1: number, param2: string');
  });

  it('should handle rest parameters', () => {
    const code = `
      function exampleFunction(...params) {
        return params.reduce((a, b) => a + b, 0);
      }
    `;
    const testData = [[1, 2, 3]];
    const result = getTypedParameterList(code, testData);
    expect(result).toBe('...params: number[]');

    const code2 = `
      function exampleFunction(param1, param2, ...params) {
        return params.map(p => p.value);
      }`;
    const testData2 = [[1, 2]];
    const result2 = getTypedParameterList(code2, testData2);
    expect(result2).toBe('param1: number, param2: number, ...params: any[]');
  });

  it('should handle complex objects', () => {
    const code = `
      function exampleFunction(param) {
        return param.value;
      }
    `;
    const testData = [{ value: 42 }];
    const result = getTypedParameterList(code, testData);
    expect(result).toBe('param: { value: number }');
  });

  it('should test non-serializable assignment patterns', () => {
    const code = `
      function exampleFunction(param1 = () => ({})) {
        return param1.key;
      }
    `;

    const testData = [[() => ({})]];
    const result = getTypedParameterList(code, testData);
    expect(result).toBe('param1: any = () => ({})');
  });

  it('should handle nested objects', () => {
    const code = `
      function exampleFunction(param) {
        return param.nested.value;
      }
    `;
    const testData = [{ nested: { value: 42 } }];
    const result = getTypedParameterList(code, testData);
    expect(result).toBe('param: { nested: { value: number } }');
  });

  it('should handle arrays of mixed types', () => {
    const code = `
      function exampleFunction(param) {
        return param.map(item => item.value);
      }
    `;
    const testData = [[[{ value: 1 }, { value: 'test' }]]];
    const result = getTypedParameterList(code, testData);
    expect(result).toBe('param: { value: number | string }[]');

    const testData2 = [[[1, 'test']]];
    const result2 = getTypedParameterList(code, testData2);
    expect(result2).toBe('param: (number | string)[]');
  });

  it('should handle null value', () => {
    const code = `
      function exampleFunction(param) {
        return param ? param.value : null;
      }
    `;
    const testData = [[null]];
    const result = getTypedParameterList(code, testData);
    expect(result).toBe('param: any');

    const testData2 = [null];
    const result2 = getTypedParameterList(code, testData2);
    expect(result2).toBe('param: any');
  });

  it('should handle empty arrays', () => {
    const code = `
      function exampleFunction(param) {
        return param.length;
      }
    `;
    const testData = [[[]]];
    const result = getTypedParameterList(code, testData);
    expect(result).toBe('param: any[]');
  });

  it('should handle unnamed parameters', () => {
    const code = `
      function exampleFunction([param1, param2]) {
        return param1 + param2;
      }
    `;
    const testData = [[[1, 2]]];
    const result = getTypedParameterList(code, testData);
    expect(result).toBe('arg: number[]');
  });

  it('should throw an error for invalid code', () => {
    const code = `
      function exampleFunction(param1, param2 {
        return param1 + param2;
      }
    `;
    const testData = [[1, 2]];
    // Mock console error to avoid cluttering test output
    vi.spyOn(console, 'error').mockImplementation(() => {});

    expect(() => getTypedParameterList(code, testData)).toThrowError(
      'Invalid formula code',
    );
  });
});
