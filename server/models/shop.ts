import mongoose, { type Model, Schema, models } from 'mongoose';
import { runtimeTypes } from '~/types/runtimeTypes.generated';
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

ShopSchema.plugin(leanDefaults);

const ShopModel: Model<Shop> =
  models.Shop || mongoose.model<Shop>('Shop', ShopSchema);

export default ShopModel;
