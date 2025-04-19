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

declare type Currency = 'Bits' | 'Digitokens';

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
