import { Document, Model } from 'mongoose';

declare type Inventory = {
  category: string;
  items: Item[];
}[];

declare type Item = {
  name: string;
  description: string;
  price: number;
  limit: number;
  image: string;
  restriction: string;
  veteran: boolean;
  hidden: boolean;
} & Document;

declare type Shop = {
  name: string;
  inventory: Inventory;
  visibility: string;
  currency: 'Bits' | 'Digitokens';
  image: string;
  hidden: boolean;
} & Document;

declare type ShopModel = Model<Shop>;
