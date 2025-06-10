declare type CharType = 'Human' | 'Digimon';
/**
 * @deprecated No longer needed with the new character system.
 */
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
declare type ArmorLevel = Level | 'Armor';
declare type SelectableLevel = Exclude<ArmorLevel, 'Egg'>;
declare type Currency = 'Bits' | 'Digitokens';
declare type DiscountMode = 'Add' | 'Multiply';
declare type Gender = 'Male' | 'Female' | string;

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
  restriction?: string;
  type: ItemType;
  veteran?: boolean;
  hidden?: boolean;
}

declare interface Category extends WithId {
  name: string;
  description?: string;
  image?: string;
  items: Item[];
  hidden?: boolean;
}

declare interface Shop extends WithId {
  name: string;
  categories: Category[];
  visibility?: string;
  currency: Currency;
  image?: string;
  hidden?: boolean;
  description?: string;
}

declare interface Formula extends WithId {
  formula: string;
  name: string;
  testData: unknown[][];
  result: unknown[]; // Result of the formula execution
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

// Character's Class
type CharClass = {
  class: string;
  subclass?: string;
};

// Subclass Definition (Named to match CharacterClass)
declare interface CharacterSubclass extends WithId {
  name: string;
  description: string;
  hidden: boolean;
}

// Class Definition (Didn't want to call this Class to avoid confusion with JS Class)
declare interface CharacterClass extends WithId {
  name: string;
  type: CharType;
  description: string;
  hidden: boolean;
  subclasses?: CharacterSubclass[];
}

type Veteran =
  | {
      value: true;
      from: Board;
    }
  | { value: false };

type Line = {
  [key in SelectableLevel]?: string[];
};

declare interface RPGCharacter extends WithId {
  name: CharName;
  gender: Gender;
  classes: [CharClass, CharClass?];
  line?: Line;
  personality: string;
  history: string;
  appearance: string; // Description or image URL
  type: CharType;
}

declare interface Human extends RPGCharacter {
  type: 'Human';
  age: number; // Age of the human character
}

// TODO: Allow different gender per level?
declare interface Digimon extends RPGCharacter {
  type: 'Digimon';
  line: Line; // Digimon line (e.g. Rookie, Champion, etc.)
  currentForm: string; // Current form of the Digimon
  mainForm: string; // Main form of the Digimon
  defining: string; // Optional Defining Marks for a Digimon
  custom?: false; // Used for type narrowing. Not needed for actual Digimon.
}

declare type CustomDigimonSingleForm = WithId & {
  name: string;
  attacks: {
    name: string;
    description: string;
  }[];
  description: string;
  abilities: {
    name: string;
    description: string;
  }[];
  image?: string;
  other?: string;
};

declare type CustomDigimonForms = {
  [key in SelectableLevel]?: CustomDigimonSingleForm[];
};

declare interface CustomDigimon extends Pick<Digimon, '_id' | 'type'> {
  creator?: string; // User ID or Username of creator, depending on where it's being used
  custom: true;
  forms: Partial<CustomDigimonForms>; // Custom forms for the Digimon
}

declare type Partner = Human | Digimon;

declare type Character = (Human | Digimon) & {
  partners: Partner[];
  inventory: InventoryItem[];
  ep: number;
  veteran: Veteran;
  credits: Credit[];
  coupons: Coupon[];
};

declare interface User extends WithId {
  name: string;
  email: string;
  avatar?: string;
  //password: string;
  role: RoleType;
  characters: Character[];
  currencies: {
    [key in Currency]: number;
  };
  updated?: Date;
  created?: Date;
}

declare interface ConfigSetting<T extends string | number = string>
  extends WithId {
  name: string;
  display: string;
  value: T;
  description?: string;
  options?: T[] | string; // string = runtimeTypes key, T[] = array of values
  inputOptions?: Record<string, unknown>; // Used for prop binding on input components (e.g. min: 1, max: 5)
  // More as needed
}

declare interface CartItem {
  name: string;
  quantity: number;
  shop?: string; // Required for purchases, not for selling
  character?: NonNullable<Character['_id']>;
}

declare type CartType = 'buy' | 'sell';

declare type CartItemPrice = {
  price: number;
  currency: Currency;
  limit?: number;
  quantity: number;
};

declare interface CartStoreState {
  items: Record<string, CartItem>;
  prices: Record<string, CartItemPrice>;
}

declare type Cart = { [key in CartType]: CartStoreState };

declare type PaginatedResult<T> = {
  items: T[];
  pagination: {
    page: number;
    limit: number;
    totalItems: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  } | null;
};

declare type MagicTokenType = 'login' | 'change-email';

declare interface MagicToken {
  token: string;
  email: string;
  type: MagicTokenType;
  createdAt: Date;
  used: boolean;
  meta?: {
    newEmail?: string;
  };
}

// Stats

declare type InventoryStat = {
  name: string;
  count: number;
};

declare type WealthStat = {
  name: string;
  currencies: User['currencies'];
  totalCurrency?: number; // Only used if sorting by total currency
};

declare type UserStat = {
  name: string;
  avatar?: string;
  role: RoleType;
  characterCount: number;
};
