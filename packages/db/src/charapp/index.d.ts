import { Document, Model } from 'mongoose';

declare type Subclass = {
  name: string;
  description: string;
  hidden: boolean;
} & Document;

declare type Class = {
  type: 'Human' | 'Digimon';
  name: string;
  description: string;
  hidden: boolean;
  subclasses: Subclass[];
} & Document;

declare type ClassModel = Model<Class>;
declare type SubclassModel = Model<Subclass>;
