declare type CharType = 'Human' | 'Digimon';
declare type AppType = CharType | 'Custom Digimon';
declare type RoleType = 'Member' | 'Staff' | 'Admin' | 'Root';
declare type ItemType = 'Cards' | 'Support' | 'Misc';
declare type Board = 'ANDC/Recoded/DCD' | 'Digital Dreams';
declare type Level =
  | 'Egg'
  | 'Fresh/Baby I'
  | 'In-Training/Baby II'
  | 'Rookie/Child'
  | 'Champion/Adult'
  | 'Ultimate/Perfect'
  | 'Mega/Ultimate'
  | 'Ultra/Super Ultimate';
declare type Currency = 'Bits' | 'Digitokens';

interface Discount {
  name: string;
  shop: string;
}

declare interface Credit extends Discount {
  priceLimit: number;
}

declare interface Coupon extends Discount {
  discount: number;
}

declare interface Item {
  name: string;
  description?: string;
  price: number;
  limit?: number;
  image?: string;
  restriction: string;
  veteran?: boolean;
  hidden?: boolean;
}

declare interface Inventory {
  category: string;
  items: Item[];
}

declare interface Shop {
  name: string;
  inventory: Inventory[];
  visibility?: string;
  currency: Currency;
  image?: string;
  hidden?: boolean;
}

declare interface Formula {
  formula: string;
  name: string;
}

declare interface PowerLevel {
  name: string;
  value: number;
  localized: string;
}

declare interface Audit {
  created: Date;
  member: string;
  action: string;
  other: string;
}

declare interface InventoryItem {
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
}

declare interface Character {
  name: {
    first: string;
    last?: string;
  };
  type: CharType;
  classes: {
    class: string;
    subclass?: string;
  }[];
  inventory: InventoryItem[];
  ep: number;
  veteran: boolean;
  credits: Credit[];
  coupons: Coupon[];
}

declare interface User {
  name: string;
  email: string;
  //password: string;
  role: RoleType;
  characters: Character[];
  currencies: {
    [key in Currency]: number;
  };
  updated?: luxon.DateTime;
  created?: luxon.DateTime;
}
