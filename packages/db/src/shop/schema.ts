import { Currency } from '@fm-tools/core';
import { Schema, Types } from 'mongoose';

/**
 * Shop Item Type
 */
export interface Item {
  /**
   * Item Name
   */
  name: string;
  /**
   * Item Description
   */
  description?: string;
  /**
   * Item Price
   */
  price: number;
  /**
   * The max amount of this item that can be in the inventory.
   */
  limit?: number;
  /**
   * An image to display for this item.
   */
  image?: string;
  /**
   * Any restrictions on this item.
   */
  restriction: string;
  /**
   * Does this item get the veteran discount?
   */
  veteran?: boolean;
  /**
   * Is this item staff only?
   */
  hidden?: boolean;
}

/**
 * Inventory/Category Type
 */
export interface Inventory {
  /**
   * Category Name
   */
  category: string;
  /**
   * Items in Category
   */
  items: Types.DocumentArray<Item>;
}

/**
 * Shop Type
 */
export interface Shop {
  /**
   * Shop Name
   */
  name: string;
  /**
   * Shop Inventory
   */
  inventory: Types.DocumentArray<Inventory>;
  /**
   * When is the shop visible?
   */
  visibility?: string;
  /**
   * The currency the shop uses.
   */
  currency: Currency;
  /**
   * An image to represent the shop.
   */
  image?: string;
  /**
   * Staff Only Shop?
   */
  hidden?: boolean;
}

/**
 * @ignore
 */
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

/**
 * @ignore
 */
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

/**
 * @ignore
 */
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

/**
 * @ignore
 */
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
