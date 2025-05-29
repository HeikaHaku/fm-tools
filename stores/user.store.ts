import { useStorage } from '@vueuse/core';
import { skipHydrate } from 'pinia';

export const useUserStore = defineStore('user', () => {
  const cart = useStorage<Cart>('cart', {
    buy: { items: {}, prices: {} },
    sell: { items: {}, prices: {} },
  });

  const cartSize = computed(() => ({
    buy: Object.values(cart.value.buy.items).length,
    sell: Object.values(cart.value.sell.items).length,
  }));

  // type test = CartStoreState['prices'][keyof CartStoreState['prices']];

  const fetchAll = async () =>
    await useFetch('/api/user', {
      method: 'GET',
      lazy: true,
    });

  const fetchOne = async (id: 'me' | NonNullable<WithId['_id']>) =>
    await useFetch(`/api/user/${id}`, {
      method: 'GET',
      lazy: true,
    });

  // Alias for fetchOne('me')
  const fetchMe = async () => await fetchOne('me');

  const update = async (
    id: 'me' | NonNullable<WithId['_id']>,
    user: Partial<User>,
  ) =>
    await useFetch(`/api/user/${id}`, {
      method: 'POST',
      body: user,
    });

  const deleteUser = async (id: 'me' | NonNullable<WithId['_id']>) =>
    await useFetch(`/api/user/${id}`, {
      method: 'DELETE',
    });

  const changeAvatar = async (
    id: 'me' | NonNullable<WithId['_id']>,
    avatar: string,
  ) =>
    await useFetch(`/api/user/${id}/change-avatar`, {
      method: 'PATCH',
      body: { avatar },
    });

  const requestMagicLink = async (email: string) =>
    await useFetch('/api/auth/magic/request', {
      method: 'POST',
      body: { email },
    });

  const verifyMagicLink = async (token: string) =>
    await useFetch('/api/auth/magic/verify', {
      method: 'GET',
      query: { token },
    });

  const addCharacter = async (
    // Added for clarity on what fields are acceptable
    user: 'me' | User['name'] | NonNullable<User['_id']>,
    character: Character,
  ) =>
    await useFetch(`/api/user/${user}/character`, {
      method: 'POST',
      body: character,
    });

  const updateCharacter = async (
    user: 'me' | User['name'] | NonNullable<User['_id']>,
    character: Partial<Character>,
  ) =>
    await useFetch(`/api/user/${user}/character/${character._id}`, {
      method: 'POST',
      body: character,
    });

  const deleteCharacter = async (
    user: 'me' | User['name'] | NonNullable<User['_id']>,
    character: NonNullable<Character['_id']>,
  ) =>
    await useFetch(`/api/user/${user}/character/${character}`, {
      method: 'DELETE',
    });

  const addPartner = async (
    user: 'me' | User['name'] | NonNullable<User['_id']>,
    character: NonNullable<Character['_id']>,
    partner: Partner,
  ) =>
    await useFetch(`/api/user/${user}/character/${character}/partner`, {
      method: 'POST',
      body: partner,
    });

  const updatePartner = async (
    user: 'me' | User['name'] | NonNullable<User['_id']>,
    character: NonNullable<Character['_id']>,
    partner: Partial<Partner>,
  ) =>
    await useFetch(`/api/user/${user}/character/${character}/partner`, {
      method: 'POST',
      body: partner,
    });

  const deletePartner = async (
    user: 'me' | User['name'] | NonNullable<User['_id']>,
    character: NonNullable<Character['_id']>,
    partner: NonNullable<Partner['_id']>,
  ) =>
    await useFetch(
      `/api/user/${user}/character/${character}/partner/${partner}`,
      {
        method: 'DELETE',
      },
    );

  const addDiscount = async (
    user: User['name'] | NonNullable<User['_id']>,
    character: NonNullable<Character['_id']>,
    discount: { coupons?: Coupon[]; credits?: Credit[] },
  ) =>
    await useFetch(`/api/user/${user}/character/${character}/discount`, {
      method: 'POST',
      body: discount,
    });

  const purchase = async (
    user: 'me' | User['name'] | NonNullable<User['_id']>,
    character: NonNullable<Character['_id']>,
    cart: CartItem[],
    discounts?: { coupons?: Coupon[]; credits?: Credit[] },
  ) => {
    const ret = await useFetch(
      `/api/user/${user}/character/${character}/purchase`,
      {
        method: 'POST',
        body: { cart, discounts },
      },
    );

    await fetchMe();

    return ret;
  };

  const sell = async (
    user: 'me' | User['name'] | NonNullable<User['_id']>,
    character: NonNullable<Character['_id']>,
    cart: CartItem[],
  ) => {
    const ret = await useFetch(
      `/api/user/${user}/character/${character}/sell`,
      {
        method: 'POST',
        body: { cart },
      },
    );

    await fetchMe();

    return ret;
  };

  async function addToCart(
    item: CartItem,
    price: CartItemPrice,
    type: CartType,
  ) {
    const name = type === 'buy' ? `${item.shop}//${item.name}` : item.name;
    if (name in cart.value[type].items) {
      if (type === 'buy')
        cart.value[type].items[name]!.quantity += item.quantity;
      else cart.value[type].items[name]!.quantity = item.quantity;
    } else cart.value[type].items[name] = item;
    cart.value[type].prices[name] = price;
  }

  async function clearCart(type: CartType) {
    cart.value[type].items = {};
    cart.value[type].prices = {};
  }

  async function removeFromCart(item: CartItem, type: CartType) {
    const name = type === 'buy' ? `${item.shop}//${item.name}` : item.name;
    // eslint-disable-next-line @typescript-eslint/no-dynamic-delete
    if (name in cart.value[type].items) delete cart.value[type].items[name];
    // eslint-disable-next-line @typescript-eslint/no-dynamic-delete
    if (name in cart.value[type].prices) delete cart.value[type].prices[name];
  }

  return {
    cart: skipHydrate(cart),
    cartSize,

    addToCart,
    clearCart,
    removeFromCart,

    fetchAll,
    fetchOne,
    fetchMe,
    update,
    deleteUser,
    changeAvatar,

    requestMagicLink,
    verifyMagicLink,

    addCharacter,
    updateCharacter,
    deleteCharacter,
    addPartner,
    updatePartner,
    deletePartner,
    addDiscount,
    purchase,
    sell,
  };
});
