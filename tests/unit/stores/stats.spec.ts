import { setActivePinia, createPinia } from 'pinia';
import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('#app/composables/fetch', () => ({
  useFetch: vi.fn().mockResolvedValue({ data: { value: null } }),
}));

const mockedUseFetch = vi.mocked(
  await import('#app/composables/fetch').then((m) => m.useFetch),
  true,
);

describe('stats store', () => {
  let store: ReturnType<typeof useStatsStore>;

  beforeEach(() => {
    setActivePinia(createPinia());
    store = useStatsStore();
    mockedUseFetch.mockClear();
  });

  it('fetches popular items', async () => {
    const page = 1;
    const limit = 10;
    await store.popularItems(page, limit);
    expect(mockedUseFetch).toHaveBeenCalled();
    const call = mockedUseFetch.mock.calls[0];
    expect(call).toBeDefined();
    const [url, options] = call!;
    expect(url).toBe('/api/stats/item');
    expect(options).toEqual({
      method: 'GET',
      immediate: false,
      query: { page, limit },
    });
  });

  it('fetches wealthiest users', async () => {
    const currency = 'Bits';
    const page = 1;
    const limit = 10;
    await store.wealthiest(currency, page, limit);
    expect(mockedUseFetch).toHaveBeenCalled();
    const call = mockedUseFetch.mock.calls[0];
    expect(call).toBeDefined();
    const [url, options] = call!;
    expect(url).toBe('/api/stats/wealth');
    expect(options).toEqual({
      method: 'GET',
      immediate: false,
      query: { currency, page, limit },
    });
  });

  it('fetches user list', async () => {
    const page = 1;
    const limit = 10;
    const staff = false;
    await store.userList({ page, limit, staff });
    expect(mockedUseFetch).toHaveBeenCalled();
    const call = mockedUseFetch.mock.calls[0];
    expect(call).toBeDefined();
    const [url, options] = call!;
    expect(url).toBe('/api/stats/users');
    expect(options).toEqual({
      method: 'GET',
      immediate: false,
      query: { page, limit, staff },
    });
  });

  it('fetches staff list', async () => {
    const page = 1;
    const limit = 10;
    await store.userList({ page, limit, staff: true });
    expect(mockedUseFetch).toHaveBeenCalled();
    const call = mockedUseFetch.mock.calls[0];
    expect(call).toBeDefined();
    const [url, options] = call!;
    expect(url).toBe('/api/stats/users');
    expect(options).toEqual({
      method: 'GET',
      immediate: false,
      query: { page, limit, staff: true },
    });
  });
});
