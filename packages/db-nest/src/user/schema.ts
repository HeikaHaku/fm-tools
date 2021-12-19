import { Schema, Types } from 'mongoose';
import { hash } from 'bcryptjs';
import CharacterSchema, { Character } from '../characters/schema';
import { Role, Currency, RoleType } from '@fm-tools/core';

export interface User {
  name: string;
  email: string;
  password: string;
  role: RoleType;
  characters: Types.DocumentArray<Character>;
  currencies: {
    [key in Currency]: number;
  };
  updated: Date;
}

export const UserSchema = new Schema<User>({
  name: {
    type: String,
    required: [true, 'Please include your username.'],
    unique: true,
  },
  email: {
    type: String,
    required: [true, 'Please include your email.'],
  },
  password: {
    type: String,
    required: [true, 'Please include your password.'],
  },
  role: {
    type: String,
    enum: ['Root', 'Admin', 'Staff', 'Member'],
    default: 'Member',
  },
  characters: [CharacterSchema],
  currencies: {
    Bits: {
      type: Number,
      required: true,
      default: 0,
    },
    Digitokens: {
      type: Number,
      required: true,
      default: 0,
    },
  },
  updated: {
    type: Date,
  },
});

export const UserFactory = async () => {
  const schema = UserSchema;

  schema.pre('save', async function (next) {
    if (this.isModified('password')) {
      this.password = await hash(this.password, 10);
    }
    this.updated = new Date();
    next();
  });

  return schema;
};
