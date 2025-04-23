export const useShopStore = defineStore('shop', () => {
  const fetchAllShops = async (
    search?: string,
    page?: number,
    limit?: number,
  ) =>
    await useFetch('/api/shop', {
      method: 'GET',
      lazy: true,
      query: { search, page, limit },
    });

  const fetchShop = async (shop: string) =>
    // @ts-expect-error This route exists, but throws an error anyway
    await useFetch(`/api/shop/${shop}`, { method: 'GET', lazy: true });

  // TODO: Strip inventory and categories
  const update = async (shop: string, body: Partial<Shop>) =>
    await useFetch(`/api/shop/${shop}`, {
      method: 'POST',
      lazy: true,
      body,
    });

  /**
   * Partial because inventory not needed
   * @param body
   * @returns
   */
  const addShop = async (body: Partial<Shop>) =>
    await useFetch('/api/shop', {
      method: 'POST',
      body,
    });

  const deleteShop = async (shop: string) =>
    await useFetch(`/api/shop/${shop}`, {
      // @ts-expect-error This route exists, but throws an error anyway
      method: 'DELETE',
      lazy: true,
    });

  // const uploadShops = async (body: Shop[]) =>
  //   await useFetch('/api/shop/upload', {
  //     method: 'POST',
  //     body,
  //   });

  const addItem = async (
    shop: string,
    item: Item,
    category: string = 'Uncategorized',
  ) =>
    await useFetch(`/api/shop/${shop}/item/${category}`, {
      method: 'POST',
      lazy: true,
      body: item,
    });

  const updateItem = async (
    shop: string,
    item: Partial<Item>,
    category: string = 'Uncategorized',
  ) =>
    await useFetch(`/api/shop/${shop}/item/${category}/${item._id}`, {
      method: 'POST',
      lazy: true,
      body: item,
    });

  const deleteItem = async (
    shop: string,
    item: string,
    category: string = 'Uncategorized',
  ) =>
    await useFetch(`/api/shop/${shop}/item/${category}/${item}`, {
      method: 'DELETE',
      lazy: true,
    });

  const addCategory = async (shop: string, category: string) =>
    await useFetch(`/api/shop/${shop}/category/${category}`, {
      method: 'POST',
      lazy: true,
    });

  const updateCategory = async (
    shop: string,
    category: string,
    newName: string,
  ) =>
    await useFetch(`/api/shop/${shop}/category/${category}/update`, {
      method: 'POST',
      lazy: true,
      body: { name: newName },
    });

  const deleteCategory = async (
    shop: string,
    category: string,
    preserveItems?: boolean,
  ) =>
    await useFetch(`/api/shop/${shop}/category/${category}`, {
      method: 'DELETE',
      lazy: true,
      query: { preserveItems },
    });

  return {
    fetchAllShops,
    fetchShop,
    update,
    addShop,
    deleteShop,
    // uploadShops,
    addItem,
    updateItem,
    deleteItem,
    addCategory,
    updateCategory,
    deleteCategory,
  };
});
