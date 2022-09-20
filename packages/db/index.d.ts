import { Document } from 'mongoose';
import type { PL, Item, InventoryItem, Shop, Subclass, Class, Credit, Coupon, Partner, Character, User, Audit } from '@fm-tools/core';

export type PLDoc = PL & Document;

export type ItemDoc = Item & Document;

export type InventoryItemDoc = InventoryItem & Document;

export type ShopDoc = Shop & Document;

export type SubclassDoc = Subclass & Document;

export type ClassDoc = Class & Document;

export type CreditDoc = Credit & Document;

export type CouponDoc = Coupon & Document;

export type PartnerDoc = Partner & Document;

export type CharacterDoc = Character & Document;

export type UserDoc = User & Document;

export type AuditDoc = Audit & Document;
