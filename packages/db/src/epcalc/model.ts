import { Schema, model } from 'mongoose';
import { FormulaModel, PLModel } from '.';

const formulaSchema = new Schema({
  formula: {
    type: String,
    required: true,
  },
  name: {
    type: String,
    required: true,
    unique: true,
  },
});

const powerLevelSchema = new Schema({
  name: {
    type: String,
    required: true,
    unique: true,
  },
  value: {
    type: Number,
    required: true,
  },
  localized: {
    type: String,
    required: true,
    unique: true,
  },
});

formulaSchema.methods.getFormula = function () {
  const formula = this;
  if (!formula) throw new Error("Formula doesn't exist.");
  return new Function('return ' + formula.formula)();
};

export const Formulas: FormulaModel = model('Formula', formulaSchema);
export const PLs: PLModel = model('PL', powerLevelSchema);
