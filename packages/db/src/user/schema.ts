import { Schema, Types } from 'mongoose';
import { hash } from 'bcryptjs';
import CharacterSchema, { Character } from '../characters/schema';
import { Role, Currency, RoleType } from '@fm-tools/core';

/**
 * User Type
 */
export interface User {
  /**
   * User Name
   */
  name: string;
  /**
   * User Email
   */
  email: string;
  /**
   * User Password
   */
  password: string;
  /**
   * User Permissions
   */
  role: RoleType;
  /**
   * User Characters
   */
  characters: Types.DocumentArray<Character>;
  /**
   * User Currencies
   */
  currencies: {
    [key in Currency]: number;
  };
  /**
   * User Last Modified
   */
  updated: Date;
}

/**
 * @ignore
 */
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

/**
 * @ignore
 * @returns
 */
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
