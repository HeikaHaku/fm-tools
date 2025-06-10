import { setActivePinia, createPinia } from 'pinia';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { mockNuxtImport } from '@nuxt/test-utils/runtime';

const { mockedUseFetch } = vi.hoisted(() => {
  return {
    mockedUseFetch: vi.fn().mockResolvedValue({ data: { value: null } }),
  };
});

mockNuxtImport('useFetch', () => mockedUseFetch);

describe('config store', () => {
  let store: ReturnType<typeof useConfigStore>;

  beforeEach(() => {
    setActivePinia(createPinia());
    store = useConfigStore();
    mockedUseFetch.mockClear();
  });

  it('fetches all config settings', async () => {
    await store.fetchAll();
    expect(mockedUseFetch).toHaveBeenCalled();
    const call = mockedUseFetch.mock.calls[0];
    expect(call).toBeDefined();
    const [url, options] = call!;
    expect(url).toBe('/api/config');
    expect(options).toEqual({
      method: 'GET',
      lazy: true,
    });
  });

  it('fetches a specific config setting', async () => {
    const id = 'mock-id';
    await store.fetchOne(id);
    expect(mockedUseFetch).toHaveBeenCalled();
    const call = mockedUseFetch.mock.calls[0];
    expect(call).toBeDefined();
    const [url, options] = call!;
    expect(url).toBe(`/api/config/${id}`);
    expect(options).toEqual({
      method: 'GET',
      lazy: true,
    });
  });

  it('updates a config setting', async () => {
    const id = 'mock-id';
    const config = { _id: id } as ConfigSetting;
    await store.update(id, config);
    expect(mockedUseFetch).toHaveBeenCalled();
    const call = mockedUseFetch.mock.calls[0];
    expect(call).toBeDefined();
    const [url, options] = call!;
    expect(url).toBe(`/api/config/${id}`);
    expect(options).toEqual({
      method: 'POST',
      body: config,
    });
  });
});
