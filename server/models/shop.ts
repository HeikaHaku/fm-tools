import mongoose, { type Model, Schema, model } from 'mongoose';
import { runtimeTypes } from '#imports';
import leanDefaults from 'mongoose-lean-defaults';

const ItemSchema = new Schema<Item>({
  name: { type: String, required: true, index: true },
  description: String,
  price: { type: Number, required: true },
  limit: Number,
  image: String,
  restriction: String,
  type: {
    type: String,
    enum: runtimeTypes.ItemType,
    required: true,
    default: 'Misc',
  },
  veteran: { type: Boolean, default: false },
  hidden: { type: Boolean, default: false, required: true },
});

const CategorySchema = new Schema<Category>({
  name: { type: String, required: true, index: true },
  description: String,
  image: String,
  items: { type: [ItemSchema], required: true },
  hidden: { type: Boolean, required: true, default: false },
});

const ShopSchema = new Schema<Shop>({
  name: { type: String, required: true, unique: true, index: true },
  categories: [CategorySchema],
  visibility: String,
  currency: { type: String, default: 'Bits', enum: runtimeTypes.Currency },
  image: String,
  hidden: { type: Boolean, default: false },
  description: String,
});

ShopSchema.pre('save', function (next) {
  // Check for duplicate category names
  const categoryNames = new Set<string>();
  for (const category of this.categories ?? []) {
    const name = category.name.trim().toLowerCase();
    if (categoryNames.has(name))
      return next(new Error('Category names must be unique within a shop.'));
    categoryNames.add(name);
  }

  // Check for duplicate item names across all categories
  const itemNames = new Set<string>();
  for (const category of this.categories ?? []) {
    for (const item of category.items ?? []) {
      const name = item.name.trim().toLowerCase();
      if (itemNames.has(name))
        return next(new Error('Item names must be unique within a shop.'));
      itemNames.add(name);
    }
  }

  next();
});

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const plugin = (leanDefaults as any)?.default
  ? // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (leanDefaults as any).default
  : leanDefaults;
ShopSchema.plugin(plugin);

const ShopModel: Model<Shop> =
  mongoose.models.Shop || model<Shop>('Shop', ShopSchema);

export default ShopModel;
