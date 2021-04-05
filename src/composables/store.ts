import { useStore } from 'vuex';
import { ref, computed } from 'vue';
import { SET_ACTIVE_CHARACTER, SET_EDIT_CHARACTER } from '@/store/actions/characters';

export function getStoreUtils() {
  const store = useStore();

  const loading = computed(() => store.getters.status === 'loading');

  const characters = computed(() => store.getters.characters);

  const activeCharacter = computed(() => store.getters.character);

  const cart = computed((): Cart => store.getters.cart);

  const cartSize = computed(() => cart.value.length);

  const setCharacter = (character: any): void => store.commit(SET_ACTIVE_CHARACTER, character);

  const setEditCharacter = () => store.commit(SET_EDIT_CHARACTER, activeCharacter.value);

  const isActive = (character: { _id: any }): boolean => {
    if (activeCharacter.value) return activeCharacter.value?._id === character._id;
    return false;
  };

  const isAuthenticated = computed(() => store.getters.isAuthenticated);

  return { loading, characters, activeCharacter, cart, cartSize, setCharacter, setEditCharacter, isActive, isAuthenticated };
}

export type Cart = {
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
}[];

export type Shop = {
  name: string;
  inventory: {
    category?: string;
    items: {
      name: string;
      description: string;
      price: number;
      limit: number;
      image: string;
      restriction: string;
    }[];
  }[];
  visibility: string;
  currency: string;
  image: string;
};
