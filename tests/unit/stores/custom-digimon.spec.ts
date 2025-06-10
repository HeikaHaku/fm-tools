import { setActivePinia, createPinia } from 'pinia';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { mockNuxtImport } from '@nuxt/test-utils/runtime';

const { mockedUseFetch } = vi.hoisted(() => {
  return {
    mockedUseFetch: vi.fn().mockResolvedValue({ data: { value: null } }),
  };
});

mockNuxtImport('useFetch', () => mockedUseFetch);

describe('custom digimon store', () => {
  let store: ReturnType<typeof useCustomDigimonStore>;

  beforeEach(() => {
    setActivePinia(createPinia());
    store = useCustomDigimonStore();
    mockedUseFetch.mockClear();
  });

  it('fetches all custom digimon', async () => {
    const search = 'test';
    const page = 1;
    const limit = 10;
    await store.fetchAll({ search, page, limit });
    expect(mockedUseFetch).toHaveBeenCalled();
    const call = mockedUseFetch.mock.calls[0];
    expect(call).toBeDefined();
    const [url, options] = call!;
    expect(url).toBe('/api/character/custom-digimon');
    expect(options).toEqual({
      method: 'GET',
      query: { search, page, limit },
      cache: 'no-cache',
      immediate: false,
    });
  });

  it('fetches a specific custom digimon', async () => {
    const digimonId = 'mock';
    await store.fetchOne(digimonId);
    expect(mockedUseFetch).toHaveBeenCalled();
    const call = mockedUseFetch.mock.calls[0];
    expect(call).toBeDefined();
    const [url, options] = call!;
    expect(url).toBe(`/api/character/custom-digimon/${digimonId}`);
    expect(options).toEqual({
      method: 'GET',
    });
  });

  it('adds a new custom digimon', async () => {
    const newDigimon = {
      custom: true,
    } as CustomDigimon;
    await store.create(newDigimon);
    expect(mockedUseFetch).toHaveBeenCalled();
    const call = mockedUseFetch.mock.calls[0];
    expect(call).toBeDefined();
    const [url, options] = call!;
    expect(url).toBe('/api/character/custom-digimon');
    expect(options).toEqual({
      method: 'POST',
      body: newDigimon,
    });
  });

  it('updates a custom digimon', async () => {
    const digimonId = 'mock';
    const updatedDigimon = {
      _id: digimonId,
      custom: true,
    } as CustomDigimon;
    const user = 'test-user';
    await store.update({ id: digimonId, customDigimon: updatedDigimon, user });
    expect(mockedUseFetch).toHaveBeenCalled();
    const call = mockedUseFetch.mock.calls[0];
    expect(call).toBeDefined();
    const [url, options] = call!;
    expect(url).toBe(`/api/character/custom-digimon/${digimonId}`);
    expect(options).toEqual({
      method: 'POST',
      body: updatedDigimon,
      query: { user },
    });
  });

  it('deletes a custom digimon', async () => {
    const digimonId = 'mock';
    await store.deleteCustomDigimon(digimonId);
    expect(mockedUseFetch).toHaveBeenCalled();
    const call = mockedUseFetch.mock.calls[0];
    expect(call).toBeDefined();
    const [url, options] = call!;
    expect(url).toBe(`/api/character/custom-digimon/${digimonId}`);
    expect(options).toEqual({
      method: 'DELETE',
    });
  });
});
