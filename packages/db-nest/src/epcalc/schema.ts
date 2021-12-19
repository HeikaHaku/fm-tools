import { Schema, Types } from 'mongoose';
import { hash } from 'bcryptjs';
import CharacterSchema, { Character } from '../characters/schema';
import { Role, Currency, RoleType } from '@fm-tools/core';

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
