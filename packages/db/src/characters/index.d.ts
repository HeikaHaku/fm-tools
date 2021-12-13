import { Document, Model } from 'mongoose';

type Currency = 'Bits' | 'Digitokens';

declare type Coupon = {
    name: string,
    shop: string,
    priceLimit: number,
} & Document;

declare type Credit = {
    name: string,
    shop: string,
    discount: number
} & Document;
  
declare type Item = {
    name: string,
    description?: string,
    price: {
        base: number,
        adjusted: {
            price: number,
            quantity: number,
        }[],
        currency: 'Bits' | 'Digitokens',
    },
    image?: string,
    type: 'Cards' | 'Support' | 'Misc',
    restriction?: string,
    limit?: number,
    veteran: boolean,
} & Document;
  
declare type Partner = {
    name: {
        first: string,
        last?: string,
    },
    type: 'Human' | 'Digimon',
    classes: {
        class: string,
        subclass?: string
    }[]
} & Document;

declare type Character = {
    name: {
        first: string,
        last?: string,
    },
    type: 'Human' | 'Digimon',
    partners: Partner[],
    classes: {
        class: string,
        subclass?: string
    }[],
    inventory: Item[],
    ep: number,
    veteran: boolean,
    credits: Credit[],
    coupon: Coupon[],
} & Document;

declare type CouponModel = Model<Coupon>;
declare type CreditModel = Model<Credit>;
declare type ItemModel = Model<Item>;
declare type PartnerModel = Model<Partner>;
declare type CharacterModel = Model<Character>;

declare type CartTotals = {
    [key in Currency]?: {
        name: key,
        num: number,
        sum: number
    }
}
