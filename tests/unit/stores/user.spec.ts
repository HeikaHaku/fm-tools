import { setActivePinia, createPinia } from 'pinia';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { mockNuxtImport } from '@nuxt/test-utils/runtime';

const { mockedUseFetch } = vi.hoisted(() => {
  return {
    mockedUseFetch: vi.fn().mockResolvedValue({ data: { value: null } }),
  };
});

mockNuxtImport('useFetch', () => mockedUseFetch);

describe('user store', () => {
  let store: ReturnType<typeof useUserStore>;

  beforeEach(() => {
    setActivePinia(createPinia());
    store = useUserStore();
    // Reset the cart to ensure a clean state for each test
    store.clearCart('buy');
    store.clearCart('sell');
    mockedUseFetch.mockClear();
  });

  it('fetches all users', async () => {
    await store.fetchAll();
    expect(mockedUseFetch).toHaveBeenCalled();
    const call = mockedUseFetch.mock.calls[0];
    expect(call).toBeDefined();
    const [url, options] = call!;
    expect(url).toBe('/api/user');
    expect(options).toEqual({
      method: 'GET',
      lazy: true,
    });
  });

  it('fetches a specific user', async () => {
    const userId = 'mock';
    await store.fetchOne(userId);
    expect(mockedUseFetch).toHaveBeenCalled();
    const call = mockedUseFetch.mock.calls[0];
    expect(call).toBeDefined();
    const [url, options] = call!;
    expect(url).toBe(`/api/user/${userId}`);
    expect(options).toEqual({
      method: 'GET',
      lazy: true,
    });
  });

  it('fetches the current user', async () => {
    await store.fetchMe();
    expect(mockedUseFetch).toHaveBeenCalled();
    const call = mockedUseFetch.mock.calls[0];
    expect(call).toBeDefined();
    const [url, options] = call!;
    expect(url).toBe('/api/user/me');
    expect(options).toEqual({
      method: 'GET',
      lazy: true,
    });
  });

  it('updates a user', async () => {
    const userId = 'mock';
    const userData = { name: 'Updated User' };
    await store.update(userId, userData);
    expect(mockedUseFetch).toHaveBeenCalled();
    const call = mockedUseFetch.mock.calls[0];
    expect(call).toBeDefined();
    const [url, options] = call!;
    expect(url).toBe(`/api/user/${userId}`);
    expect(options).toEqual({
      method: 'POST',
      body: userData,
    });
  });

  it('deletes a user', async () => {
    const userId = 'mock';
    await store.deleteUser(userId);
    expect(mockedUseFetch).toHaveBeenCalled();
    const call = mockedUseFetch.mock.calls[0];
    expect(call).toBeDefined();
    const [url, options] = call!;
    expect(url).toBe(`/api/user/${userId}`);
    expect(options).toEqual({
      method: 'DELETE',
    });
  });

  it('requests a magic link', async () => {
    const email = 'example@example.com';
    const type = 'login';
    await store.requestMagicLink(email, type);
    expect(mockedUseFetch).toHaveBeenCalled();
    const call = mockedUseFetch.mock.calls[0];
    expect(call).toBeDefined();
    const [url, options] = call!;
    expect(url).toBe('/api/auth/magic/request');
    expect(options).toEqual({
      method: 'POST',
      body: { email, type, meta: undefined },
    });
  });

  it('verifies a magic link', async () => {
    const token = 'mock-token';
    await store.verifyMagicLink(token);
    expect(mockedUseFetch).toHaveBeenCalled();
    const call = mockedUseFetch.mock.calls[0];
    expect(call).toBeDefined();
    const [url, options] = call!;
    expect(url).toBe('/api/auth/magic/verify');
    expect(options).toEqual({
      method: 'POST',
      body: token,
    });
  });

  it('adds a character to a user', async () => {
    const user = 'mock';
    const character = {
      name: { first: 'New', last: 'Character' },
    } as Character;
    await store.addCharacter(user, character);
    expect(mockedUseFetch).toHaveBeenCalled();
    const call = mockedUseFetch.mock.calls[0];
    expect(call).toBeDefined();
    const [url, options] = call!;
    expect(url).toBe(`/api/user/${user}/character`);
    expect(options).toEqual({
      method: 'POST',
      body: character,
    });
  });

  it('updates a character for a user', async () => {
    const user = 'mock';
    const character = {
      _id: 'char1',
      name: { first: 'Updated', last: 'Character' },
    } as Partial<Character>;
    const quantities = { item1: { quantity: 10, basePrice: 100 } };
    await store.updateCharacter(user, character, quantities);
    expect(mockedUseFetch).toHaveBeenCalled();
    const call = mockedUseFetch.mock.calls[0];
    expect(call).toBeDefined();
    const [url, options] = call!;
    expect(url).toBe(`/api/user/${user}/character/${character._id}`);
    expect(options).toEqual({
      method: 'POST',
      body: { character, quantities },
    });
  });

  it('deletes a character for a user', async () => {
    const user = 'mock';
    const characterId = 'char1';
    await store.deleteCharacter(user, characterId);
    expect(mockedUseFetch).toHaveBeenCalled();
    const call = mockedUseFetch.mock.calls[0];
    expect(call).toBeDefined();
    const [url, options] = call!;
    expect(url).toBe(`/api/user/${user}/character/${characterId}`);
    expect(options).toEqual({
      method: 'DELETE',
    });
  });

  it('adds a partner to a character', async () => {
    const user = 'mock';
    const characterId = 'char1';
    const partner = { name: { first: 'New', last: 'Partner' } } as Partner;
    await store.addPartner(user, characterId, partner);
    expect(mockedUseFetch).toHaveBeenCalled();
    const call = mockedUseFetch.mock.calls[0];
    expect(call).toBeDefined();
    const [url, options] = call!;
    expect(url).toBe(`/api/user/${user}/character/${characterId}/partner`);
    expect(options).toEqual({
      method: 'POST',
      body: partner,
    });
  });

  it('updates a partner for a character', async () => {
    const user = 'mock';
    const characterId = 'char1';
    const partner = {
      _id: 'partner1',
      name: { first: 'Updated', last: 'Partner' },
    } as Partial<Partner>;
    await store.updatePartner(user, characterId, partner);
    expect(mockedUseFetch).toHaveBeenCalled();
    const call = mockedUseFetch.mock.calls[0];
    expect(call).toBeDefined();
    const [url, options] = call!;
    expect(url).toBe(`/api/user/${user}/character/${characterId}/partner`);
    expect(options).toEqual({
      method: 'POST',
      body: partner,
    });
  });

  it('deletes a partner from a character', async () => {
    const user = 'mock';
    const characterId = 'char1';
    const partnerId = 'partner1';
    await store.deletePartner(user, characterId, partnerId);
    expect(mockedUseFetch).toHaveBeenCalled();
    const call = mockedUseFetch.mock.calls[0];
    expect(call).toBeDefined();
    const [url, options] = call!;
    expect(url).toBe(
      `/api/user/${user}/character/${characterId}/partner/${partnerId}`,
    );
    expect(options).toEqual({
      method: 'DELETE',
    });
  });

  it('adds a discount to a user', async () => {
    const user = 'mock';
    const characterId = 'char1';
    const discount = { coupons: [], credits: [] } as {
      coupons?: Coupon[];
      credits?: Credit[];
    };
    await store.addDiscount(user, characterId, discount);
    expect(mockedUseFetch).toHaveBeenCalled();
    const call = mockedUseFetch.mock.calls[0];
    expect(call).toBeDefined();
    const [url, options] = call!;
    expect(url).toBe(`/api/user/${user}/character/${characterId}/discount`);
    expect(options).toEqual({
      method: 'POST',
      body: discount,
    });
  });

  it('purchases items for a character', async () => {
    const user = 'mock';
    const characterId = 'char1';
    const cart = [{ item: 'item1', quantity: 2 }] as unknown as CartItem[];
    await store.purchase(user, characterId, cart);
    expect(mockedUseFetch).toHaveBeenCalled();
    const call = mockedUseFetch.mock.calls[0];
    expect(call).toBeDefined();
    const [url, options] = call!;
    expect(url).toBe(`/api/user/${user}/character/${characterId}/purchase`);
    expect(options).toEqual({
      method: 'POST',
      body: { cart, discounts: undefined },
    });
  });

  it('sells items for a character', async () => {
    const user = 'mock';
    const characterId = 'char1';
    const cart = [{ item: 'item1', quantity: 2 }] as unknown as CartItem[];
    await store.sell(user, characterId, cart);
    expect(mockedUseFetch).toHaveBeenCalled();
    const call = mockedUseFetch.mock.calls[0];
    expect(call).toBeDefined();
    const [url, options] = call!;
    expect(url).toBe(`/api/user/${user}/character/${characterId}/sell`);
    expect(options).toEqual({
      method: 'POST',
      body: { cart },
    });
  });

  it('verifies cart sizes', () => {
    const { cart, cartSize } = store;
    expect(cart.buy.items).toBeDefined();
    expect(cart.sell.items).toBeDefined();
    expect(cartSize.buy).toBe(0);
    expect(cartSize.sell).toBe(0);
    expect(cart.buy.prices).toBeDefined();
    expect(cart.sell.prices).toBeDefined();
    expect(Object.keys(cart.buy.items).length).toBe(0);
    expect(Object.keys(cart.sell.items).length).toBe(0);
    expect(Object.keys(cart.buy.prices).length).toBe(0);
    expect(Object.keys(cart.sell.prices).length).toBe(0);
    expect(cart.buy).toEqual({
      items: {},
      prices: {},
    });
    expect(cart.sell).toEqual({
      items: {},
      prices: {},
    });
  });

  it('adds an item to the buy cart', async () => {
    const { cart } = storeToRefs(store);
    const item = { name: 'item1', quantity: 2, shop: 'shop1' } as CartItem;
    const price = {
      price: 100,
      currency: 'Bits',
      quantity: 2,
    } as CartItemPrice;
    await store.addToCart(item, price, 'buy');
    expect(cart.value.buy.items['shop1//item1']).toBeDefined();
    expect(cart.value.buy.items['shop1//item1']!.quantity).toBe(2);
    expect(cart.value.buy.prices['shop1//item1']).toBeDefined();
    expect(cart.value.buy.prices['shop1//item1']!.price).toBe(100);
    expect(cart.value.buy.prices['shop1//item1']!.currency).toBe('Bits');
  });

  it('adds an item to the cart twice', async () => {
    const { cart } = storeToRefs(store);
    const item = { name: 'item1', quantity: 1, shop: 'shop1' } as CartItem;
    const price = {
      price: 150,
      currency: 'Bits',
      quantity: 1,
    } as CartItemPrice;
    await store.addToCart(item, price, 'buy');
    expect(cart.value.buy.items['shop1//item1']).toBeDefined();
    expect(cart.value.buy.items['shop1//item1']!.quantity).toBe(1);
    const item2 = { name: 'item1', quantity: 2, shop: 'shop1' } as CartItem;
    const price2 = {
      price: 150,
      currency: 'Bits',
      quantity: 2,
    } as CartItemPrice;
    await store.addToCart(item2, price2, 'buy');
    expect(cart.value.buy.items['shop1//item1']).toBeDefined();
    expect(cart.value.buy.items['shop1//item1']!.quantity).toBe(3);
    expect(cart.value.buy.prices['shop1//item1']).toBeDefined();
    expect(cart.value.buy.prices['shop1//item1']!.price).toBe(150);
    expect(cart.value.buy.prices['shop1//item1']!.currency).toBe('Bits');
  });

  it('adds an item to the sell cart', async () => {
    const { cart } = storeToRefs(store);
    const item = { name: 'item1', quantity: 2 } as CartItem;
    const price = { price: 50, currency: 'Bits', quantity: 2 } as CartItemPrice;
    await store.addToCart(item, price, 'sell');
    expect(cart.value.sell.items['item1']).toBeDefined();
    expect(cart.value.sell.items['item1']!.quantity).toBe(2);
    expect(cart.value.sell.prices['item1']).toBeDefined();
    expect(cart.value.sell.prices['item1']!.price).toBe(50);
    expect(cart.value.sell.prices['item1']!.currency).toBe('Bits');
  });

  it('adds an item to the sell cart twice', async () => {
    const { cart } = storeToRefs(store);
    const item = { name: 'item1', quantity: 1 } as CartItem;
    const price = { price: 75, currency: 'Bits', quantity: 1 } as CartItemPrice;
    await store.addToCart(item, price, 'sell');
    expect(cart.value.sell.items['item1']).toBeDefined();
    expect(cart.value.sell.items['item1']!.quantity).toBe(1);
    const item2 = { name: 'item1', quantity: 3 } as CartItem;
    const price2 = {
      price: 75,
      currency: 'Bits',
      quantity: 3,
    } as CartItemPrice;
    await store.addToCart(item2, price2, 'sell');
    expect(cart.value.sell.items['item1']).toBeDefined();
    expect(cart.value.sell.items['item1']!.quantity).toBe(3);
    expect(cart.value.sell.prices['item1']).toBeDefined();
    expect(cart.value.sell.prices['item1']!.price).toBe(75);
    expect(cart.value.sell.prices['item1']!.currency).toBe('Bits');
  });

  it('clears the buy cart', async () => {
    const { cart } = storeToRefs(store);
    await store.clearCart('buy');
    expect(cart.value.buy.items).toEqual({});
    expect(cart.value.buy.prices).toEqual({});
  });

  it('clears the sell cart', async () => {
    const { cart } = storeToRefs(store);
    await store.clearCart('sell');
    expect(cart.value.sell.items).toEqual({});
    expect(cart.value.sell.prices).toEqual({});
  });

  it('removes an item from the buy cart', async () => {
    const { cart } = storeToRefs(store);
    const item = { name: 'item1', quantity: 2, shop: 'shop1' } as CartItem;
    const price = {
      price: 100,
      currency: 'Bits',
      quantity: 2,
    } as CartItemPrice;
    await store.addToCart(item, price, 'buy');
    expect(cart.value.buy.items['shop1//item1']).toBeDefined();
    expect(cart.value.buy.prices['shop1//item1']).toBeDefined();
    await store.removeFromCart(item, 'buy');
    expect(cart.value.buy.items['shop1//item1']).toBeUndefined();
    expect(cart.value.buy.prices['shop1//item1']).toBeUndefined();
  });

  it('removes an item from the sell cart', async () => {
    const { cart } = storeToRefs(store);
    const item = { name: 'item1', quantity: 2 } as CartItem;
    const price = { price: 50, currency: 'Bits', quantity: 2 } as CartItemPrice;
    await store.addToCart(item, price, 'sell');
    expect(cart.value.sell.items['item1']).toBeDefined();
    expect(cart.value.sell.prices['item1']).toBeDefined();
    await store.removeFromCart(item, 'sell');
    expect(cart.value.sell.items['item1']).toBeUndefined();
    expect(cart.value.sell.prices['item1']).toBeUndefined();
  });
});
