import { Schema } from 'mongoose';

export interface Formula {
  formula: string;
  name: string;
}

export interface PowerLevel {
  name: string;
  value: number;
  localized: string;
}

export const FormulaSchema = new Schema<Formula>({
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

export const PLSchema = new Schema<PowerLevel>({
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
