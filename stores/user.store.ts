import { useStorage } from '@vueuse/core';

export const useUserStore = defineStore('user', () => {
  type CartType = 'buy' | 'sell';
  const cart = useStorage<{ [key in CartType]: Set<CartItem> }>('cart', {
    buy: new Set<CartItem>(),
    sell: new Set<CartItem>(),
  });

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
  ) =>
    await useFetch(`/api/user/${user}/character/${character}/purchase`, {
      method: 'POST',
      body: { cart, discounts },
    });

  const sell = async (
    user: 'me' | User['name'] | NonNullable<User['_id']>,
    character: NonNullable<Character['_id']>,
    cart: CartItem[],
  ) =>
    await useFetch(`/api/user/${user}/character/${character}/sell`, {
      method: 'POST',
      body: { cart },
    });

  async function addToCart(item: CartItem, type: CartType) {
    cart.value[type].add(item);
  }

  async function clearCart(item: CartItem, type: CartType) {
    cart.value[type].clear();
  }

  async function removeFromCart(item: CartItem, type: CartType) {
    cart.value[type].delete(item);
  }

  return {
    cart,

    addToCart,
    clearCart,
    removeFromCart,

    fetchAll,
    fetchOne,
    fetchMe,
    update,
    deleteUser,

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
