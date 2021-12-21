import { CharType } from '@fm-tools/core';
import { Schema, Types } from 'mongoose';

/**
 * Subclass Type
 */
export interface Subclass {
  /**
   * Subclass Name
   */
  name: string;
  /**
   * Subclass Description
   */
  description: string;
  /**
   * Staff Only Subclass?
   */
  hidden: boolean;
}

/**
 * Class Type
 */
export interface Class {
  /**
   * Type of Class (Human or Digimon)
   */
  type: CharType;
  /**
   * Class Name
   */
  name: string;
  /**
   * Class Description
   */
  description: string;
  /**
   * Staff Only Class?
   */
  hidden: boolean;
  /**
   * List of Subclasses, if any
   */
  subclasses: Types.DocumentArray<Subclass>;
}

/**
 * @ignore
 */
const SubclassSchema = new Schema<Subclass>({
  name: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  hidden: {
    type: Boolean,
    required: true,
    default: false,
  },
});

/**
 * @ignore
 */
export const ClassSchema = new Schema<Class>({
  type: {
    type: String,
    enum: ['Human', 'Digimon'],
    required: true,
  },
  name: {
    type: String,
    required: true,
    unique: true,
  },
  description: {
    type: String,
    required: true,
  },
  hidden: {
    type: Boolean,
    required: true,
    default: false,
  },
  subclasses: [SubclassSchema],
});

/*classSchema.pre('find', function (next) {
      this.populate('subclasses.subclass');
      next();
  })*/

/**
 * @ignore
 */
ClassSchema.pre('validate', function (next) {
  if (!this.subclasses) next();
  const unique = [];

  for (let i = 0, l = this.subclasses.length; i < l; i++) {
    const name = this.subclasses[i].name;

    if (unique.indexOf(name) > -1) return next(new Error('Duplicated Subclass!'));
    unique.push(name);
  }

  next();
});
