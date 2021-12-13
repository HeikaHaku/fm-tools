import { Document, Model } from 'mongoose';
import { Coupon, Credit, InventoryItem as Item, Partner, Character } from '@fm-tools/core';

declare type CouponModel = Model<Coupon>;
declare type CreditModel = Model<Credit>;
declare type ItemModel = Model<Item>;
declare type PartnerModel = Model<Partner>;
declare type CharacterModel = Model<Character>;