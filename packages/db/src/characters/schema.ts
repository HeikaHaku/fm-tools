import { CharType, Currency, ItemType } from '@fm-tools/core';
import { Schema, Types } from 'mongoose';

/**
 * Coupon Type
 */
export interface Coupon extends Types.Subdocument {
  /**
   * Name of Coupon
   */
  name: string;
  /**
   * Which shop the Coupon can be used in
   */
  shop: Types.ObjectId;
  /**
   * Maximum price of the Coupon
   */
  priceLimit: number;
}

/**
 * Credit Type
 */
export interface Credit extends Types.Subdocument {
  /**
   * Name of Credit
   */
  name: string;
  /**
   * Which shop the Credit can be used in
   */
  shop: Types.ObjectId;
  /**
   * The discount this credit gives.
   */
  discount: number;
}

/**
 * Inventory Item Type
 */
export interface InventoryItem extends Types.Subdocument {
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
  price: {
    /**
     * The base price of the item.
     */
    base: number;
    /**
     * The price of the item after the discount.
     */
    adjusted: {
      /**
       * The specific discount for this version of the item.
       */
      price: number;
      /**
       * The number of items purchased at this price point.
       */
      quantity: number;
    }[];
    /**
     * The currency used to purchase this item.
     */
    currency: Currency;
  };
  /**
   * An image to display for this item.
   */
  image?: string;
  /**
   * Type of Item
   */
  type?: ItemType;
  /**
   * Any restrictions on this item.
   */
  restriction?: string;
  /**
   * The maximum amount of this item that can be in the inventory.
   */
  limit?: number;
  /**
   * Does this item get the veteran discount?
   */
  veteran?: boolean;
}

/**
 * Partner Type
 */
export interface Partner extends Types.Subdocument {
  /**
   * Partner Name
   */
  name: {
    /**
     * The first/only name of the partner.
     */
    first: string;
    /** Optional last name of the partner. */
    last?: string;
  };
  /**
   * Type of Character (Human/Digimon)
   */
  type: CharType;
  /**
   * Which classes this partner has.
   */
  classes: {
    /**
     * The main class of the partner.
     */
    class: string;
    /**
     * This class's subclass.
     */
    subclass?: string;
  }[];
}

/**
 * Character Type
 */
export interface Character extends Types.Subdocument {
  /**
   * Character Name
   */
  name: {
    /**
     * The first/only name of the character.
     */
    first: string;
    /**
     * Optional last name of the character.
     */
    last?: string;
  };
  /**
   * Type of Character (Human/Digimon)
   */
  type: CharType;
  /**
   * List of partners this character has.
   */
  partners: Types.DocumentArray<Partner>;
  /**
   * List of classes this character has.
   */
  classes: {
    /**
     * The main class of the character.
     */
    class: string;
    /**
     * This class's subclass.
     */
    subclass?: string;
  }[];
  /**
   * List of items this character has.
   */
  inventory: Types.DocumentArray<InventoryItem>;
  /**
   * Amount of Energy Points this character has.
   */
  ep?: number;
  /**
   * Does this character get the veteran discount?
   * (Is this character from a previous version of either forum?)
   */
  veteran?: boolean;
  /**
   * List of coupons this character has.
   */
  coupons: Types.DocumentArray<Coupon>;
  /**
   * List of credits this character has.
   */
  credits: Types.DocumentArray<Credit>;
}

/**
 * @ignore
 */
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

/**
 * @ignore
 */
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

/**
 * @ignore
 */
const InventoryItemSchema = new Schema<InventoryItem>({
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

/**
 * @ignore
 */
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

/**
 * @ignore
 */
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
  inventory: [InventoryItemSchema],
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

/**
 * @ignore
 */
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
