import { setActivePinia, createPinia } from 'pinia';
import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('#app/composables/fetch', () => ({
  useFetch: vi.fn().mockResolvedValue({ data: { value: null } }),
}));

const mockedUseFetch = vi.mocked(
  await import('#app/composables/fetch').then((m) => m.useFetch),
  true,
);

describe('admin store', () => {
  let store: ReturnType<typeof useAdminStore>;

  beforeEach(() => {
    setActivePinia(createPinia());
    store = useAdminStore();
    mockedUseFetch.mockClear();
  });

  it('fetches all audits', async () => {
    const search = 'test';
    const page = 1;
    const limit = 10;
    await store.fetchAudits(search, page, limit);
    expect(mockedUseFetch).toHaveBeenCalled();
    const call = mockedUseFetch.mock.calls[0];
    expect(call).toBeDefined();
    const [url, options] = call!;
    expect(url).toBe('/api/admin/audits');
    expect(options).toEqual({
      method: 'GET',
      query: { search, page, limit },
      lazy: true,
      transform: expect.any(Function), // We can check the transform function separately if needed
    });
    expect(options).toBeDefined();
    expect(options!.transform).toBeDefined();
    expect(typeof options!.transform).toBe('function');
    const transform = options!.transform as (response: unknown) => unknown;
    const mockResponse = {
      items: [
        { created: '2023-10-01T00:00:00Z', otherField: 'value1' },
        { created: '2023-10-02T00:00:00Z', otherField: 'value2' },
      ],
    };
    const transformedResponse = transform(mockResponse);
    expect(transformedResponse).toEqual({
      items: [
        { created: new Date('2023-10-01T00:00:00Z'), otherField: 'value1' },
        { created: new Date('2023-10-02T00:00:00Z'), otherField: 'value2' },
      ],
    });
  });
});
