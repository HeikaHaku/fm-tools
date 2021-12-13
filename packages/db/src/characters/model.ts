import { Schema } from 'mongoose';

const couponSchema = new Schema({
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

const creditSchema = new Schema({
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

const itemSchema = new Schema({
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

const partnerSchema = new Schema({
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

const characterSchema = new Schema({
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
  partners: [partnerSchema],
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
  inventory: [itemSchema],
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
  credits: [creditSchema],
  coupons: [couponSchema],
});

characterSchema.pre('validate', function (next) {
  if (!this.partners) next();
  const unique = [];

  for (let i = 0, l = this.partners.length; i < l; i++) {
    const name = this.partners[i].name.first;
    const last = this.partners[i].name.last;

    if (unique.indexOf(name) > -1 && last && unique.indexOf(`${name} ${last}`) > 1) return next(new Error('Duplicated Partner'));
    unique.push(last ? `${name} ${last}` : name);
  }
});

//module.exports = characterSchema;
export default characterSchema;
