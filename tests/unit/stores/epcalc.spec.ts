import { setActivePinia, createPinia } from 'pinia';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { mockNuxtImport } from '@nuxt/test-utils/runtime';

const { mockedUseFetch } = vi.hoisted(() => {
  return {
    mockedUseFetch: vi.fn().mockResolvedValue({ data: { value: null } }),
  };
});

mockNuxtImport('useFetch', () => mockedUseFetch);

describe('epcalc store', () => {
  let store: ReturnType<typeof useEPCalcStore>;

  beforeEach(() => {
    setActivePinia(createPinia());
    store = useEPCalcStore();
    mockedUseFetch.mockClear();
  });

  it('fetches all powerlevels', async () => {
    await store.fetchAllPowerLevels();
    expect(mockedUseFetch).toHaveBeenCalled();
    const call = mockedUseFetch.mock.calls[0];
    expect(call).toBeDefined();
    const [url, options] = call!;
    expect(url).toBe('/api/epcalc/power-levels');
    expect(options).toEqual({
      method: 'GET',
    });
  });

  it('fetches a specific powerlevel', async () => {
    await store.fetchPowerLevel('mock', true);
    expect(mockedUseFetch).toHaveBeenCalled();
    const call = mockedUseFetch.mock.calls[0];
    expect(call).toBeDefined();
    const [url, options] = call!;
    expect(url).toBe('/api/epcalc/power-levels/mock');
    expect(options).toEqual({
      method: 'GET',
      query: { localized: true },
    });
  });

  it('adds a new powerlevel', async () => {
    const newPowerLevel = {
      _id: 'mock',
      name: 'New Power Level',
      localized: 'New Power Level',
      value: 100,
    };
    await store.addPowerLevel(newPowerLevel);
    expect(mockedUseFetch).toHaveBeenCalled();
    const call = mockedUseFetch.mock.calls[0];
    expect(call).toBeDefined();
    const [url, options] = call!;
    expect(url).toBe('/api/epcalc/power-levels');
    expect(options).toEqual({
      method: 'POST',
      body: newPowerLevel,
    });
  });

  it('updates an existing powerlevel', async () => {
    const updatedPowerLevel = {
      _id: 'mock',
      name: 'Updated Power Level',
      localized: 'Updated Power Level',
      value: 200,
    };
    await store.updatePowerLevel(updatedPowerLevel, true);
    expect(mockedUseFetch).toHaveBeenCalled();
    const call = mockedUseFetch.mock.calls[0];
    expect(call).toBeDefined();
    const [url, options] = call!;
    expect(url).toBe('/api/epcalc/power-levels/mock');
    expect(options).toEqual({
      method: 'POST',
      body: updatedPowerLevel,
      query: { localized: true },
    });
  });

  it('deletes a powerlevel', async () => {
    const powerLevelToDelete = { _id: 'mock' } as PowerLevel;
    await store.deletePowerLevel(powerLevelToDelete, true);
    expect(mockedUseFetch).toHaveBeenCalled();
    const call = mockedUseFetch.mock.calls[0];
    expect(call).toBeDefined();
    const [url, options] = call!;
    expect(url).toBe('/api/epcalc/power-levels/mock');
    expect(options).toEqual({
      method: 'DELETE',
      query: { localized: true },
    });
  });

  it('fetches all formulas', async () => {
    await store.fetchAllFormulas();
    expect(mockedUseFetch).toHaveBeenCalled();
    const call = mockedUseFetch.mock.calls[0];
    expect(call).toBeDefined();
    const [url, options] = call!;
    expect(url).toBe('/api/epcalc/formulas');
    expect(options).toEqual({
      method: 'GET',
    });
  });

  it('fetches a specific formula', async () => {
    await store.fetchFormula('mock');
    expect(mockedUseFetch).toHaveBeenCalled();
    const call = mockedUseFetch.mock.calls[0];
    expect(call).toBeDefined();
    const [url, options] = call!;
    expect(url).toBe('/api/epcalc/formulas/mock');
    expect(options).toEqual({
      method: 'GET',
    });
  });

  it('adds a new formula', async () => {
    const newFormula = {
      _id: 'mock',
      name: 'New Formula',
      formula: 'x + y',
    } as Formula;
    await store.addFormula(newFormula);
    expect(mockedUseFetch).toHaveBeenCalled();
    const call = mockedUseFetch.mock.calls[0];
    expect(call).toBeDefined();
    const [url, options] = call!;
    expect(url).toBe('/api/epcalc/formulas');
    expect(options).toEqual({
      method: 'POST',
      body: newFormula,
    });
  });

  it('updates an existing formula', async () => {
    const updatedFormula = {
      _id: 'mock',
      name: 'Updated Formula',
      formula: 'x * y',
    } as Formula;
    await store.updateFormula(updatedFormula);
    expect(mockedUseFetch).toHaveBeenCalled();
    const call = mockedUseFetch.mock.calls[0];
    expect(call).toBeDefined();
    const [url, options] = call!;
    expect(url).toBe('/api/epcalc/formulas/mock');
    expect(options).toEqual({
      method: 'POST',
      body: updatedFormula,
    });
  });

  it('deletes a formula', async () => {
    const formulaToDelete = 'mock';
    await store.deleteFormula(formulaToDelete);
    expect(mockedUseFetch).toHaveBeenCalled();
    const call = mockedUseFetch.mock.calls[0];
    expect(call).toBeDefined();
    const [url, options] = call!;
    expect(url).toBe('/api/epcalc/formulas/mock');
    expect(options).toEqual({
      method: 'DELETE',
    });
  });

  it('calculates a formula', async () => {
    const data = [{ x: 1 }, { y: 2 }];
    await store.calculate('mock', data);
    expect(mockedUseFetch).toHaveBeenCalled();
    const call = mockedUseFetch.mock.calls[0];
    expect(call).toBeDefined();
    const [url, options] = call!;
    expect(url).toBe('/api/epcalc/formulas/mock/calculate');
    expect(options).toEqual({
      cache: 'no-cache',
      method: 'POST',
      body: data,
    });
  });
});
