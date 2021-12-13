import { Document, Model } from 'mongoose';

declare type Formula = Document & {
  formula: string;
  name: string;

  getFormula: () => Function;
};

declare type PowerLevel = Document & {
  name: string;
  value: number;
  localized: string;
};

declare type FormulaModel = Model<Formula>;
declare type PLModel = Model<PowerLevel>;
