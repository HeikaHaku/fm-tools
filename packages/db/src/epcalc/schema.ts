import { Schema } from 'mongoose';

/**
 * Formula Type
 */
export interface Formula {
  /**
   * A string representation of a function.
   */
  formula: string;
  /**
   * The name of the formula.
   */
  name: string;
}

/**
 * Power Level Type
 */
export interface PowerLevel {
  /**
   * Power Level Name
   */
  name: string;
  /**
   * Power Level Value
   */
  value: number;
  /**
   * Localized Name of Power Level
   */
  localized: string;
}

/**
 * @ignore
 */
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

/**
 * @ignore
 */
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
