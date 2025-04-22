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
declare type DiscountMode = 'Add' | 'Multiply';

interface WithId {
  _id?: string; // Only exists after entering the database, but guaranteed thereafter.
}

interface Discount extends WithId {
  name: string;
  shop: string;
}

declare interface Credit extends Discount {
  priceLimit: number;
}

declare interface Coupon extends Discount {
  discount: number;
}

declare interface Item extends WithId {
  name: string;
  description?: string;
  price: number;
  limit?: number;
  image?: string;
  restriction: string;
  type: ItemType;
  veteran?: boolean;
  hidden?: boolean;
}

declare interface Inventory extends WithId {
  category: string;
  items: Item[];
}

declare interface Shop extends WithId {
  name: string;
  inventory: Inventory[];
  visibility?: string;
  currency: Currency;
  image?: string;
  hidden?: boolean;
}

declare interface Formula extends WithId {
  formula: string;
  name: string;
}

declare interface PowerLevel extends WithId {
  name: string;
  value: number;
  localized: string;
}

declare interface Audit extends WithId {
  created?: Date;
  member: string;
  action: string;
  other: string;
}

declare interface InventoryItem extends WithId {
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

type CharName = {
  first: string;
  last?: string;
};

type CharClass = {
  class: string;
  subclass?: string;
};

declare interface CharacterSubclass extends WithId {
  name: string;
  description: string;
  hidden: boolean;
}

declare interface CharacterClass extends WithId {
  name: string;
  type: CharType;
  description: string;
  hidden: boolean;
  subclasses?: CharacterSubclass[];
}

declare interface Partner extends WithId {
  name: CharName;
  type: CharType;
  classes: CharClass[];
}

declare interface Character extends WithId {
  name: CharName;
  type: CharType;
  classes: CharClass[];
  partners: Partner[];
  inventory: InventoryItem[];
  ep: number;
  veteran: boolean;
  credits: Credit[];
  coupons: Coupon[];
}

declare interface User extends WithId {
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

declare interface ConfigSetting extends WithId {
  name: string;
  display: string;
  value: string;
  description?: string;
  // More as needed
}

declare interface CartItem {
  name: string;
  quantity: number;
  shop: string;
}
