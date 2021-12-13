import { Schema, model } from 'mongoose';
import { ShopModel } from '.';
import { Inventory } from '@fm-tools/core';

const itemSchema = new Schema({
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

const shopSchema = new Schema({
  name: {
    type: String,
    required: true,
    unique: true,
  },
  //inventory: [itemSchema],
  inventory: [
    {
      category: {
        type: String,
        required: true,
        default: 'Uncategorized',
        unique: true,
      },
      items: [itemSchema],
    },
  ],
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

shopSchema.pre('validate', function (next) {
  if (!this.inventory) next();
  const unique: string[] = [];

  for (let i = 0; i < this.inventory.length; i++) {
    const category = (this.inventory as Inventory)[i];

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

const Shops: ShopModel = model('Shop', shopSchema);
export default Shops;
