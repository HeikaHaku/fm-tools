import { useStore } from 'vuex';
import { ref, computed } from 'vue';
import { SET_ACTIVE_CHARACTER, SET_EDIT_CHARACTER, SET_EDIT_PARTNER } from '@/store/actions/characters';

export function getStoreUtils() {
  const store = useStore();

  const loading = computed(() => store.getters.status === 'loading');

  const characters = computed(() => store.getters.characters);

  const activeCharacter = computed(() => store.getters.character);

  const cart = computed((): Cart => store.getters.cart);

  const cartSize = computed(() => cart.value.length);

  const profile = computed(() => store.getters.profile);

  const classes = computed(() => store.getters.classes);

  const editCharacter = computed(() => store.getters.editCharacter);

  const editPartner = computed(() => store.getters.editPartner);

  const setCharacter = (character: any): void => store.commit(SET_ACTIVE_CHARACTER, character);

  const setEditCharacter = (character: any = activeCharacter.value) => store.commit(SET_EDIT_CHARACTER, character);

  const setEditPartner = (partner: any) => store.commit(SET_EDIT_PARTNER, partner);

  const isActive = (character: { _id: any }): boolean => {
    if (activeCharacter.value) return activeCharacter.value?._id === character._id;
    return false;
  };

  const isAuthenticated = computed(() => store.getters.isAuthenticated);

  return {
    loading,
    characters,
    activeCharacter,
    cart,
    cartSize,
    profile,
    classes,
    editCharacter,
    editPartner,
    setCharacter,
    setEditCharacter,
    setEditPartner,
    isActive,
    isAuthenticated,
  };
}

export type Cart = CartItem[];

export type CartItem = {
  name: string;
  description: string;
  price: {
    base: number;
    adjusted: {
      price: number;
      quantity: number;
    }[];
    currency: string;
  };
  image?: string;
  type: string;
  restriction?: string;
  limit?: number;
};

export type Shop = {
  name: string;
  inventory: Inventory;
  visibility: string;
  currency: string;
  image: string;
};

export type Inventory = {
  category?: string;
  items: Item[];
}[];

export type Item = {
  name: string;
  description: string;
  price: number;
  limit: number;
  image: string;
  restriction: string;
  veteran?: boolean;
};

export type Classes = {
  [name: string]: {
    description: string;
    subclasses: { name: string; description: string }[];
  };
};
