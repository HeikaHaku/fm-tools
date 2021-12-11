import { ComputedRef, Ref } from 'vue';
import { Store } from 'vuex';
import {
  Cart,
  CartItem,
  Character,
  CharType,
  Class,
  Classes,
  FlatCart,
  InventoryItem,
  Link,
  Model,
  NavList,
  Partner,
  PL,
  Shop,
  Subclass,
  User,
} from '@fm-tools/core';
import { RouteLocationNormalized, NavigationGuardNext } from 'vue-router';

export function getStoreUtils(): {
  store: Store<any>;
  loading: ComputedRef<boolean>;
  characters: ComputedRef<Character[]>;
  activeCharacter: ComputedRef<Character>;
  cart: ComputedRef<Cart>;
  cartSize: ComputedRef<number>;
  profile: ComputedRef<User>;
  profileTab: ComputedRef<string>;
  classes: ComputedRef<Class[]>;
  editCharacter: ComputedRef<Character>;
  editPartner: ComputedRef<Partner>;
  sortedShops: ComputedRef<Shop[]>;
  sortedPLs: ComputedRef<PL[]>;
  setCharacter: (character?: Character | null) => void;
  setEditCharacter: (character?: Character | null) => void;
  setEditPartner: (partner?: Partner | null) => void;
  isActive: (character: Character | null) => boolean;
  isAuthenticated: ComputedRef<boolean>;
  setupClasses: (type: CharType) => { classes: Ref<Classes>; classNames: Ref<string[]> };
  upload_shops: () => void;
  remove_item: (item: CartItem) => void;
};

export function getUtils(): {
  nav: ComputedRef<NavList>;
  auth: (link: Link) => boolean;
  account: ComputedRef<NavList>;
  logout: () => void;
  print: (...items: any[]) => void;
  bounded: ({ min, max, value }: { min?: number; max?: number; value?: number }) => number;
  isLink: (model: Model) => string;
  getLink: (link: string) => string;
  copyToClipboard: (text: string) => Promise<void>;
  sum: (item: CartItem | InventoryItem) => number;
  num: (item: CartItem | InventoryItem) => number;
  flatten: () => FlatCart;
};

type Transitions = {
  transitionName: Ref<string | undefined>;
  transitionMode: Ref<'default' | 'in-out' | 'out-in' | undefined>;
  transitionEnterActiveClass: Ref<string | undefined>;
  beforeEach: (to: RouteLocationNormalized, from: RouteLocationNormalized, next: NavigationGuardNext) => void;
};

export function getTransitions(transition?: string | undefined, mode?: 'default' | 'in-out' | 'out-in' | undefined, active?: string | undefined): Transitions;
