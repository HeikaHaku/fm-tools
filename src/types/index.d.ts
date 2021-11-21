declare module 'fm-tools' {
  import { ROLE, NAMES, POWER_LEVELS } from '@/models';

  export type PL = {
    name: string;
    value: number;
    localized: string;
  };

  export type Link = { icon: string; name: string; label?: string; link?: string; title?: string; tab?: string; auth?: ROLE | boolean };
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
    veteran?: boolean;
  };

  export type Inventory = {
    category?: string;
    items: Item[];
  }[];

  export type Shop = {
    name: string;
    inventory: Inventory;
    visibility: string;
    currency: string;
    image: string;
  };

  export type Classes = {
    [name: string]: {
      description: string;
      subclasses: { name: string; description: string }[];
    };
  };

  export type Character = {
    name: {
      first: string;
      last?: string;
    };
    type: string;
    classes: {
      class: string;
      subclass?: string;
    }[];
    _id?: string;
    form_type?: string;
    character_id?: string;
  };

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

/*export declare enum ROLE {
  Member,
  Staff,
  Admin,
  Root,
}

export declare enum NAMES {
  Rookie = 'Child',
  Champion = 'Adult',
  Ultimate = 'Perfect',
  Mega = 'Ultimate',
  Ultra = 'Super Ultimate',
}

export declare enum POWER_LEVELS {
  Rookie = 10,
  Champion = 30,
  Ultimate = 90,
  Mega = 270,
  Ultra = 810,
}

export declare type PL = {
  name: string;
  value: number;
  localized: string;
};

export declare type Link = { icon: string; name: string; link?: string; title?: string; tab?: string; auth?: ROLE | boolean };
export declare type NavList = Link[];

export declare type CartItem = {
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

export declare type Cart = CartItem[];

export declare type Item = {
  name: string;
  description: string;
  price: number;
  limit: number;
  image: string;
  restriction: string;
  veteran?: boolean;
};

export declare type Inventory = {
  category?: string;
  items: Item[];
}[];

export declare type Shop = {
  name: string;
  inventory: Inventory;
  visibility: string;
  currency: string;
  image: string;
};

export declare type Classes = {
  [name: string]: {
    description: string;
    subclasses: { name: string; description: string }[];
  };
};

export declare type Character = {
  name: {
    first: string;
    last?: string;
  };
  type: string;
  classes: {
    class: string;
    subclass?: string;
  }[];
  _id?: string;
  form_type?: string;
  character_id?: string;
};

export declare interface Model {
  id: string;
  appearance?: string | null;
  imageLink?: string | null;
}

export declare interface HumanModel extends Model {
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

export declare interface DigimonModel extends Model {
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

export declare interface CustomDigiModel extends Model {
  name?: string | null;
  level?: string | null;
  gender?: string | null;
  to?: string | null;
  from?: string | null;
  attacks?: string | null;
  abilities?: string | null;
  other?: string | null;
}

export declare interface ItemModel {
  name: string;
  description: string;
  price: number;
  limit: number;
}

export declare interface ShopModel {
  name: string;
  inventory: ItemModel[];
}
*/
