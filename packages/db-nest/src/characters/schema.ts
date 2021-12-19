import { CharType, Currency, ItemType } from '@fm-tools/core';
import { Schema, Types } from 'mongoose';

export interface Coupon extends Types.Subdocument {
  name: string;
  shop: Types.ObjectId;
  priceLimit: number;
}

export interface Credit extends Types.Subdocument {
  name: string;
  shop: Types.ObjectId;
  discount: number;
}

export interface Item extends Types.Subdocument {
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
  type?: ItemType;
  restriction?: string;
  limit?: number;
  veteran?: boolean;
}

export interface Partner extends Types.Subdocument {
  name: {
    first: string;
    last?: string;
  };
  type: CharType;
  classes: {
    class: string;
    subclass?: string;
  }[];
}

export interface Character extends Types.Subdocument {
  name: {
    first: string;
    last?: string;
  };
  type: CharType;
  partners: Types.DocumentArray<Partner>;
  classes: {
    class: string;
    subclass?: string;
  }[];
  inventory: Types.DocumentArray<Item>;
  ep?: number;
  veteran?: boolean;
  coupons: Types.DocumentArray<Coupon>;
  credits: Types.DocumentArray<Credit>;
}

const CouponSchema = new Schema<Coupon>({
  name: {
    type: String,
    required: true,
  },
  shop: {
    type: Schema.Types.ObjectId,
    ref: 'Shop',
    required: true,
  },
  priceLimit: {
    type: Number,
    required: true,
  },
});

const CreditSchema = new Schema<Credit>({
  name: {
    type: String,
    required: true,
  },
  shop: {
    type: Schema.Types.ObjectId,
    ref: 'Shop',
  },
  discount: {
    type: Number,
    required: true,
  },
});

const ItemSchema = new Schema<Item>({
  name: {
    type: String,
    required: true,
  },
  description: {
    type: String,
  },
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
      default: 'Bits',
      enum: ['Digitokens', 'Bits'],
    },
  },
  image: {
    type: String,
  },
  type: {
    type: String,
    enum: ['Cards', 'Support', 'Misc'],
    default: 'Misc',
  },
  restriction: {
    type: String,
  },
  limit: {
    type: Number,
    default: 999,
  },
  veteran: {
    type: Boolean,
  },
});

const PartnerSchema = new Schema<Partner>({
  name: {
    first: {
      type: String,
      required: true,
    },
    last: {
      type: String,
    },
  },
  type: {
    type: String,
    enum: ['Digimon', 'Human'],
    required: true,
  },
  classes: [
    {
      class: {
        type: String,
        required: true,
      },
      subclass: {
        type: String,
      },
    },
  ],
});

export const CharacterSchema = new Schema<Character>({
  name: {
    first: {
      type: String,
      required: true,
    },
    last: {
      type: String,
    },
  },
  type: {
    type: String,
    enum: ['Digimon', 'Human'],
    required: true,
  },
  partners: [PartnerSchema],
  classes: [
    {
      class: {
        type: String,
        required: true,
      },
      subclass: {
        type: String,
      },
    },
  ],
  inventory: [ItemSchema],
  ep: {
    type: Number,
    required: true,
    default: 0,
  },
  veteran: {
    type: Boolean,
    required: true,
    default: false,
  },
  credits: [CreditSchema],
  coupons: [CouponSchema],
});

CharacterSchema.pre('validate', function (next) {
  if (!this.partners) next();
  const unique = [];

  for (let i = 0, l = this.partners.length; i < l; i++) {
    const name = this.partners[i].name.first;
    const last = this.partners[i].name.last;

    if (unique.indexOf(name) > -1 && last && unique.indexOf(`${name} ${last}`) > 1) return next(new Error('Duplicated Partner'));
    unique.push(last ? `${name} ${last}` : name);
  }
});

export default CharacterSchema;
