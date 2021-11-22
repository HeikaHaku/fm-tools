declare module 'fm-tools' {
  import { Role, PowerLevels } from '@/models';
  export * from '@/models';

  export type CharType = 'Human' | 'Digimon';
  export type Currency = 'Bits' | 'Digitokens';

  export type PL = {
    name: string;
    value: PowerLevels;
    localized: string;
  };

  export type Formula = {
    name: string;
    formula: CallableFunction;
  };

  export type Link = { icon: string; name: string; label?: string; link?: string; title?: string; tab?: string; auth?: Role | boolean };
  export type NavList = Link[];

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

  export type Cart = CartItem[];

  export type Item = {
    name: string;
    description: string;
    price: number;
    limit: number;
    image: string;
    restriction: string;
    veteran: boolean;
    hidden: boolean;
  };

  export type Inventory = {
    category: {
      name: string;
      items: Item[];
    };
  }[];

  export type ItemType = 'Cards' | 'Support' | 'Misc';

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
  };

  export type Shop = {
    name: string;
    inventory: Inventory;
    visibility?: string;
    currency: Currency;
    image?: string;
    hidden: boolean;
  };

  export type Subclass = {
    name: string;
    description: string;
    hidden: boolean;
  };

  export type Class = {
    type: CharType;
    name: string;
    description: string;
    hidden: boolean;
    subclasses: Subclass[];
  };

  export type Classes = {
    [name: string]: Class;
  };

  export type Credit = {
    name: string;
    shop: string;
    discount: number;
  };

  export type Coupon = {
    name: string;
    shop: string;
    priceLimit: number;
  };

  export type Partner = {
    name: {
      first: string;
      last?: string;
    };
    type: CharType;
    classes: {
      class: string;
      subclass: string;
    }[];
  };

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
    _id: string;
  };

  export type User = {
    name: string;
    email: string;
    password: string;
    role: Role;
    characters: Character[];
    currencies: {
      bits: number;
      digitokens: number;
    };
    _id: string;
  };

  export type Rule = (v: string) => boolean | string;

  export type Rules = { [name: string]: Rule[] };

  export interface Model {
    id: string;
    appearance?: string | null;
    imageLink?: string | null;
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
}
