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
  hidden: { type: Boolean, default: false },
});

const InventorySchema = new Schema<Inventory>({
  category: { type: String, required: true, unique: true, index: true },
  items: { type: [ItemSchema], required: true },
});

const ShopSchema = new Schema<Shop>({
  name: { type: String, required: true, unique: true, index: true },
  inventory: [InventorySchema],
  visibility: String,
  currency: { type: String, default: 'Bits', enum: runtimeTypes.Currency },
  image: String,
  hidden: { type: Boolean, default: false },
});

/**
 * Enforce Unique Item Names Within a Shop
 */
ShopSchema.pre('validate', function (next) {
  if (!this.inventory) return next();
  const unique: string[] = [];

  for (const category of this.inventory) {
    for (const item of category.items) {
      if (unique.includes(item.name)) {
        return next(new Error('Item names must be unique within a shop.'));
      }
      unique.push(item.name);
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
