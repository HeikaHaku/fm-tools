import { CharType } from '@fm-tools/core';
import { Schema, Types } from 'mongoose';

export interface Subclass {
  name: string;
  description: string;
  hidden: boolean;
}

export interface Class {
  type: CharType;
  name: string;
  description: string;
  hidden: boolean;
  subclasses: Types.DocumentArray<Subclass>;
}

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
