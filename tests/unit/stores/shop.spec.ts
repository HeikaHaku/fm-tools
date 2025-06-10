import { setActivePinia, createPinia } from 'pinia';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { mockNuxtImport } from '@nuxt/test-utils/runtime';

const { mockedUseFetch } = vi.hoisted(() => {
  return {
    mockedUseFetch: vi.fn().mockResolvedValue({ data: { value: null } }),
  };
});

mockNuxtImport('useFetch', () => mockedUseFetch);

describe('shop store', () => {
  let store: ReturnType<typeof useShopStore>;

  beforeEach(() => {
    setActivePinia(createPinia());
    store = useShopStore();
    mockedUseFetch.mockClear();
  });

  it('fetches all shops', async () => {
    const search = 'test';
    const page = 1;
    const limit = 10;
    await store.fetchAll(search, page, limit);
    expect(mockedUseFetch).toHaveBeenCalled();
    const call = mockedUseFetch.mock.calls[0];
    expect(call).toBeDefined();
    const [url, options] = call!;
    expect(url).toBe('/api/shop');
    expect(options).toEqual({
      method: 'GET',
      lazy: true,
      query: { search, page, limit },
    });
  });

  it('fetches a specific shop', async () => {
    const shopId = 'mock';
    await store.fetchOne(shopId);
    expect(mockedUseFetch).toHaveBeenCalled();
    const call = mockedUseFetch.mock.calls[0];
    expect(call).toBeDefined();
    const [url, options] = call!;
    expect(url).toBe(`/api/shop/${shopId}`);
    expect(options).toEqual({
      method: 'GET',
      lazy: true,
    });
  });

  it('updates a shop', async () => {
    const shopId = 'mock';
    const body = { name: 'Updated Shop' };
    await store.update(shopId, body, true);
    expect(mockedUseFetch).toHaveBeenCalled();
    const call = mockedUseFetch.mock.calls[0];
    expect(call).toBeDefined();
    const [url, options] = call!;
    expect(url).toBe(`/api/shop/${shopId}`);
    expect(options).toEqual({
      method: 'POST',
      lazy: true,
      body,
      query: { deep: true },
    });
  });

  it('adds a new shop', async () => {
    const body = { name: 'New Shop' };
    await store.addShop(body);
    expect(mockedUseFetch).toHaveBeenCalled();
    const call = mockedUseFetch.mock.calls[0];
    expect(call).toBeDefined();
    const [url, options] = call!;
    expect(url).toBe('/api/shop');
    expect(options).toEqual({
      method: 'POST',
      body,
    });
  });

  it('deletes a shop', async () => {
    const shopId = 'mock';
    await store.deleteShop(shopId);
    expect(mockedUseFetch).toHaveBeenCalled();
    const call = mockedUseFetch.mock.calls[0];
    expect(call).toBeDefined();
    const [url, options] = call!;
    expect(url).toBe(`/api/shop/${shopId}`);
    expect(options).toEqual({
      method: 'DELETE',
      lazy: true,
    });
  });

  it('adds an item to a shop', async () => {
    const shopId = 'mock';
    const item = { name: 'New Item' } as Item;
    const category = 'Uncategorized';
    await store.addItem(shopId, item, category);
    expect(mockedUseFetch).toHaveBeenCalled();
    const call = mockedUseFetch.mock.calls[0];
    expect(call).toBeDefined();
    const [url, options] = call!;
    expect(url).toBe(`/api/shop/${shopId}/item/${category}`);
    expect(options).toEqual({
      method: 'POST',
      lazy: true,
      body: item,
    });
  });

  it('updates an item in a shop', async () => {
    const shopId = 'mock';
    const item = { _id: 'item1', name: 'Updated Item' };
    const category = 'Uncategorized';
    await store.updateItem(shopId, item, category);
    expect(mockedUseFetch).toHaveBeenCalled();
    const call = mockedUseFetch.mock.calls[0];
    expect(call).toBeDefined();
    const [url, options] = call!;
    expect(url).toBe(`/api/shop/${shopId}/item/${category}/${item._id}`);
    expect(options).toEqual({
      method: 'POST',
      lazy: true,
      body: item,
    });
  });

  it('deletes an item from a shop', async () => {
    const shopId = 'mock';
    const itemId = 'item1';
    const category = 'Uncategorized';
    await store.deleteItem(shopId, itemId, category);
    expect(mockedUseFetch).toHaveBeenCalled();
    const call = mockedUseFetch.mock.calls[0];
    expect(call).toBeDefined();
    const [url, options] = call!;
    expect(url).toBe(`/api/shop/${shopId}/item/${category}/${itemId}`);
    expect(options).toEqual({
      method: 'DELETE',
      lazy: true,
    });
  });

  it('adds a category to a shop', async () => {
    const shopId = 'mock';
    const category = { name: 'New Category' } as Category;
    await store.addCategory(shopId, category);
    expect(mockedUseFetch).toHaveBeenCalled();
    const call = mockedUseFetch.mock.calls[0];
    expect(call).toBeDefined();
    const [url, options] = call!;
    expect(url).toBe(`/api/shop/${shopId}/category`);
    expect(options).toEqual({
      method: 'POST',
      lazy: true,
      body: category,
    });
  });

  it('updates a category in a shop', async () => {
    const shopId = 'mock';
    const categoryId = 'cat1';
    const category = { name: 'Updated Category' } as Category;
    await store.updateCategory(shopId, categoryId, category);
    expect(mockedUseFetch).toHaveBeenCalled();
    const call = mockedUseFetch.mock.calls[0];
    expect(call).toBeDefined();
    const [url, options] = call!;
    expect(url).toBe(`/api/shop/${shopId}/category/${categoryId}`);
    expect(options).toEqual({
      method: 'POST',
      lazy: true,
      body: category,
    });
  });

  it('deletes a category from a shop', async () => {
    const shopId = 'mock';
    const categoryId = 'cat1';
    await store.deleteCategory(shopId, categoryId, false);
    expect(mockedUseFetch).toHaveBeenCalled();
    const call = mockedUseFetch.mock.calls[0];
    expect(call).toBeDefined();
    const [url, options] = call!;
    expect(url).toBe(`/api/shop/${shopId}/category/${categoryId}`);
    expect(options).toEqual({
      method: 'DELETE',
      lazy: true,
      query: { preserveItems: false },
    });
  });
});
