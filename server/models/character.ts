import { Schema, type SchemaDefinition } from 'mongoose';
import { runtimeTypes } from '#imports';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function docTransform(_: unknown, ret: any) {
  if (ret.shop && typeof ret.shop === 'object' && 'name' in ret.shop)
    ret.shop = ret.shop.name;
  return ret;
}

const CouponSchema = new Schema<Coupon>(
  {
    name: { type: String, required: true, index: true },
    // @ts-expect-error Type is different in the database, but when used will match expected type.
    shop: {
      type: Schema.Types.ObjectId,
      ref: 'Shop',
      required: true,
    },
    discount: { type: Number, required: true },
  },
  {
    _id: false,
    toJSON: { virtuals: true, transform: docTransform },
    toObject: { virtuals: true, transform: docTransform },
  },
);

const CreditSchema = new Schema<Credit>(
  {
    name: { type: String, required: true, index: true },
    // @ts-expect-error Type is different in the database, but when used will match expected type.
    shop: {
      type: Schema.Types.ObjectId,
      ref: 'Shop',
      required: true,
    },
    priceLimit: { type: Number, required: true },
  },
  {
    _id: false,
    toJSON: { virtuals: true, transform: docTransform },
    toObject: { virtuals: true, transform: docTransform },
  },
);

const ItemSchema = new Schema<InventoryItem>({
  name: { type: String, required: true, index: true },
  description: String,
  price: {
    base: {
      type: Number,
      required: true,
    },
    adjusted: [
      {
        price: {
          type: Number,
          required: true,
        },
        quantity: {
          type: Number,
          required: true,
        },
      },
    ],
    currency: {
      type: String,
      required: true,
      enum: runtimeTypes.Currency,
      default: 'Bits',
    },
  },
  image: String,
  type: {
    type: String,
    enum: runtimeTypes.ItemType,
    default: 'Misc',
    required: true,
  },
  restriction: String,
  limit: { type: Number, default: 999 },
  veteran: { type: Boolean, default: false },
});

const rpgCharacterSchema: SchemaDefinition<Human | Digimon> = {
  name: {
    first: { type: String, required: true },
    last: String,
  },
  gender: String,
  classes: [
    {
      class: { type: String, required: true },
      subclass: String,
    },
  ],
  line: {
    type: new Schema(
      Object.fromEntries(
        runtimeTypes.ArmorLevel.filter(
          (l): l is Exclude<ArmorLevel, 'Egg'> => l !== 'Egg',
        ).map((level) => [level, { type: [String], default: [] }]),
      ),
      { _id: false },
    ),
  },
  personality: String,
  history: String,
  appearance: String, // Description or image URL
  type: { type: String, enum: runtimeTypes.CharType, required: true },
  currentForm: {
    // Not really required, maybe used later?
    type: String,
    enum: runtimeTypes.ArmorLevel,
    required: function (this: { type: string }) {
      return this.type === 'Digimon';
    },
    default: function (this: { type: string }) {
      return this.type === 'Digimon' ? 'Rookie/Child' : undefined;
    },
  },
  mainForm: {
    type: String,
    enum: runtimeTypes.ArmorLevel.filter((l) => l !== 'Egg'),
    required: function (this: { type: string }) {
      return this.type === 'Digimon';
    },
    default: function (this: { type: string }) {
      return this.type === 'Digimon' ? 'Rookie/Child' : undefined;
    },
  },
  defining: {
    type: String,
    required: function (this: { type: string }) {
      return this.type === 'Digimon';
    },
    default: function (this: { type: string }) {
      return this.type === 'Digimon' ? '' : undefined;
    },
  },
};

const PartnerSchema = new Schema<Partner>(rpgCharacterSchema);

export const CharacterSchema = new Schema<Character>(
  {
    ...rpgCharacterSchema,

    partners: [PartnerSchema],
    inventory: [ItemSchema],
    ep: { type: Number, default: 0, required: true },
    veteran: {
      type: new Schema(
        {
          value: { type: Boolean, default: false, required: true },
          from: {
            type: String,
            enum: runtimeTypes.Board,
            required: function (this: { value: boolean }) {
              return this.value === true;
            },
          },
        },
        { _id: false },
      ),
      required: true,
      default: () => ({ value: false }),
    },
    coupons: [CouponSchema],
    credits: [CreditSchema],
  },
  { _id: true },
);

CharacterSchema.pre('validate', function (next) {
  if (!this.partners || this.partners.length === 0) return next();

  const seen = new Set<string>();

  for (const partner of this.partners) {
    const { first, last } = partner.name;
    const fullName = last ? `${first} ${last}` : first;

    if (seen.has(fullName)) {
      return next(new Error(`Duplicate Partner name detected: ${fullName}`));
    }

    seen.add(fullName);
  }

  next();
});

// const CharacterModel: Model<Character> =
//   models.Character || model<Character>('Character', characterSchema);

// export default CharacterModel;
