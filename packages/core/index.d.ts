import { PowerLevel, Role } from './models';
export { PowerLevel, Role } from './models';
import { Component } from 'vue';
import { Document } from 'mongoose';

export type CharType = 'Human' | 'Digimon';
export type AppType = CharType | 'Custom Digimon';
export type Currency = 'Bits' | 'Digitokens';
export type ItemType = 'Cards' | 'Support' | 'Misc';
export type Board = 'ANDC/Recoded/DCD' | 'Digital Dreams';
export type Level =
  | 'Egg'
  | 'Fresh/Baby I'
  | 'In-Training/Baby II'
  | 'Rookie/Child'
  | 'Champion/Adult'
  | 'Ultimate/Perfect'
  | 'Mega/Ultimate'
  | 'Ultra/Super Ultimate';

export type PL = {
  name: string;
  value: PowerLevel;
  localized: string;
} & Document;

export type Formula = {
  name: string;
  formula: CallableFunction;
};

export type Link = { icon: string; name: string; label?: string; link?: string; title?: string; tab?: string; auth?: Role | boolean };
export type NavList = Link[];

export type CartItem = InventoryItem;

export type Cart = CartItem[];

export type FlatItem = {
  name: string;
  price: number;
  num: number;
  currency: Currency;
  base: number;
  limit: number;
  veteran: boolean;
  item: CartItem;
};

export type FlatCart = FlatItem[];

export type CartTotals = {
  [key in Currency]?: {
    name: key;
    num: number;
    sum: number;
  };
};

export type Item = {
  name: string;
  description: string;
  price: number;
  limit: number;
  image: string;
  restriction: string;
  veteran: boolean;
  hidden: boolean;
} & Document;

export type Inventory = {
  category?: string;
  items: Item[];
}[];

export type InventoryItem = {
  name: string;
  description?: string;
  price: {
    base: number;
    adjusted: {
      price: number;
      quantity: number;
    }[];
    currency: Currency;
  };
  image?: string;
  type: ItemType;
  restriction?: string;
  limit?: number;
  veteran: boolean;
} & Document;

export type Shop = {
  name: string;
  inventory: Inventory;
  visibility?: string;
  currency: Currency;
  image?: string;
  hidden: boolean;
} & Document;

export type Subclass = {
  name: string;
  description: string;
  hidden: boolean;
} & Document;

export type Class = {
  type: CharType;
  name: string;
  description: string;
  hidden: boolean;
  subclasses: Subclass[];
} & Document;

export type Classes = {
  [name: string]: Class;
};

export type Credit = {
  name: string;
  shop: string;
  discount: number;
} & Document;

export type Coupon = {
  name: string;
  shop: string;
  priceLimit: number;
} & Document;

export type Partner = {
  name: {
    first: string;
    last?: string;
  };
  type: CharType;
  classes: {
    class: string;
    subclass?: string;
  }[];
} & Document;

export type Character = {
  name: {
    first: string;
    last?: string;
  };
  type: CharType;
  classes: {
    class: string;
    subclass?: string;
  }[];
  partners: Partner[];
  inventory: InventoryItem[];
  ep: number;
  veteran: boolean;
  credits: Credit[];
  coupons: Coupon[];
} & Document;

export type User = {
  name: string;
  email: string;
  password?: string;
  role: Role;
  characters: Character[];
  currencies: {
    [key in Currency]: number;
  };
  updated: Date;

  generateAuthToken: () => Promise<string>;
  generateAccountToken: (date: Date, data: any) => Promise<string>;
} & Document;

export type Rule = (v: string) => boolean | string;

export type Rules = { [name: string]: Rule[] };

export type ModelList<T extends Model> = {
  list: T[];
  component: Component;
  add: () => number;
  window: number;
};

export type Audit = {
  created: Date;
  member: string;
  action: string;
  other: string;
} & Document;

export interface Model {
  id: string;
  appearance?: string | null;
  imageLink?: string | null;
  type: AppType;
}

export interface HumanModel extends Model {
  name?: string | null;
  age?: string | null;
  gender?: string | null;
  tamerClass?: string | null;
  subclass?: string | null;
  secondClass?: string | null;
  secondSubclass?: string | null;
  veteran?: string | null;
  line?: string | null;
  personality?: string | null;
  history?: string | null;
  type: 'Human';
}

export interface DigimonModel extends Model {
  nickname?: string | null;
  gender?: string | null;
  subclass?: string | null;
  veteran?: string | null;
  mainForm?: string | null;
  starting?: string | null;
  line?: string | null;
  defining?: string | null;
  personality?: string | null;
  history?: string | null;
  image?: boolean;
  type: 'Digimon';
}

export interface CustomDigiModel extends Model {
  name?: string | null;
  level?: string | null;
  gender?: string | null;
  to?: string | null;
  from?: string | null;
  attacks?: string | null;
  abilities?: string | null;
  other?: string | null;
  type: 'Custom Digimon';
}

export interface ItemModel {
  name: string;
  description: string;
  price: number;
  limit: number;
}

export interface ShopModel {
  name: string;
  inventory: ItemModel[];
}
