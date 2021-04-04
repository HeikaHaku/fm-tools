import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useStore } from 'vuex';
import { NAV, ACCOUNT, ROLE } from '@/models/nav';
import { AUTH_LOGOUT } from '@/store/actions/auth';
import Swal from 'sweetalert2';
import { SET_ACTIVE_CHARACTER, SET_EDIT_CHARACTER } from '@/store/actions/characters';

export function getUtils() {
  const store = useStore();
  const route = useRoute();
  const router = useRouter();

  const auth = (link: Link): boolean => {
    if (!link.auth) return true;
    if (!store.getters.isAuthenticated) return false;
    let role = store.getters.getProfile.role;
    if (!role) return false;
    role = ROLE[role];
    return role >= link.auth;
  };

  const logout = (): void => {
    store.dispatch(AUTH_LOGOUT).then(() => {
      Swal.fire('Success', 'You have been logged out successfully.', 'success').then(() => {
        router.push('/login');
      });
    });
  };

  const nav = computed(() => {
    return NAV.filter((a) => {
      return a.auth ? auth(a) : true;
    });
  });

  const account = computed((): AccountNav => ACCOUNT.filter((a) => (a.auth ? store.getters.isAuthenticated : !store.getters.isAuthenticated)));

  const loading = computed(() => store.getters.status === 'loading');

  const characters = computed(() => store.getters.getCharacters);

  const activeCharacter = computed(() => store.getters.getCharacter);

  const cart = computed((): Cart => store.getters.getCart);

  const cartSize = computed(() => cart.value.length);

  const print = (...items: any[]): void => console.log(...items);

  const setCharacter = (character: any): void => store.commit(SET_ACTIVE_CHARACTER, character);

  const setEditCharacter = () => store.commit(SET_EDIT_CHARACTER, activeCharacter.value);

  const isActive = (character: { _id: any }): boolean => {
    if (activeCharacter.value) return activeCharacter.value?._id === character._id;
    return false;
  };

  const isAuthenticated = computed(() => store.getters.isAuthenticated);

  return { nav, auth, account, loading, characters, activeCharacter, logout, cart, cartSize, setCharacter, setEditCharacter, isActive, isAuthenticated, print };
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
}[];

export type Link = {
  icon: string;
  text: string;
  link?: string;
  title?: string;
  auth?: number | undefined;
};

export type AccountNav = {
  icon: string;
  text: string;
  link?: string;
  auth?: boolean;
}[];
