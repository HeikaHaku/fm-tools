import { Document, Model } from 'mongoose';
import { PL } from '@fm-tools/core';

// This object is different on the front-end, so need to redefine it here.
declare type Formula = Document & {
  formula: string;
  name: string;

  getFormula: () => CallableFunction;
};

declare type PowerLevel = PL;

declare type FormulaModel = Model<Formula>;
declare type PLModel = Model<PowerLevel>;
