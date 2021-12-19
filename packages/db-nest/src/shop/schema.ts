import { Currency } from '@fm-tools/core';
import { Schema, Types } from 'mongoose';

export interface Item {
  name: string;
  description?: string;
  price: number;
  limit?: number;
  image?: string;
  restriction: string;
  veteran?: boolean;
  hidden?: boolean;
}

export interface Inventory {
  category: string;
  items: Types.DocumentArray<Item>;
}

export interface Shop {
  name: string;
  inventory: Types.DocumentArray<Inventory>;
  visibility?: string;
  currency: Currency;
  image?: string;
  hidden?: boolean;
}

const ItemSchema = new Schema<Item>({
  name: {
    type: String,
    required: true,
    //Unique Names.
  },
  description: {
    type: String,
  },
  price: {
    type: Number,
    required: true,
  },
  limit: {
    type: Number,
  },
  image: {
    type: String,
  },
  restriction: {
    type: String,
  },
  veteran: {
    type: Boolean,
    required: true,
    default: false,
  },
  hidden: {
    type: Boolean,
    required: true,
    default: false,
  },
});

const InventorySchema = new Schema<Inventory>({
  category: {
    type: String,
    required: true,
    default: 'Uncategorized',
    unique: true,
  },
  items: {
    type: [ItemSchema],
    required: true,
  },
});

export const ShopSchema = new Schema<Shop>({
  name: {
    type: String,
    required: true,
    unique: true,
  },
  inventory: [InventorySchema],
  visibility: {
    type: String,
  },
  currency: {
    type: String,
    default: 'Bits',
    enum: ['Bits', 'Digitokens'],
  },
  image: {
    type: String,
  },
  hidden: {
    type: Boolean,
    required: true,
    default: false,
  },
});

ShopSchema.pre('validate', function (next) {
  if (!this.inventory) next();
  const unique: string[] = [];

  for (let i = 0; i < this.inventory.length; i++) {
    const category = (this.inventory as Inventory[])[i];

    for (let j = 0; j < category.items.length; j++) {
      const item = category.items[j];
      if (unique.includes(item.name)) {
        return next(new Error('Item names must be unique.'));
      }
      unique.push(item.name);
    }
  }

  next();
});
