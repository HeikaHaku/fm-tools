import { Schema, type Model, models, model } from 'mongoose';
import { runtimeTypes } from '~/types/runtimeTypes.generated';

const SubclassSchema = new Schema<CharacterSubclass>({
  name: { type: String, required: true, index: true },
  description: { type: String, required: true },
  hidden: { type: Boolean, default: false },
});

const ClassSchema = new Schema<CharacterClass>({
  name: { type: String, required: true, index: true },
  type: { type: String, required: true, enum: runtimeTypes.CharType },
  description: { type: String, required: true },
  hidden: { type: Boolean, default: false, required: true },
  subclasses: [SubclassSchema],
});

ClassSchema.pre('validate', function (next) {
  if (!this.subclasses) return next();

  const seen = new Set<string>();

  for (const subclass of this.subclasses) {
    if (seen.has(subclass.name))
      return next(new Error('Subclass names must be unique within a class.'));

    seen.add(subclass.name);
  }

  next();
});

const ClassModel: Model<CharacterClass> =
  models.Class || model<CharacterClass>('Class', ClassSchema);

export default ClassModel;
