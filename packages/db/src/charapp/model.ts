import { Schema, model } from 'mongoose';
import { ClassModel } from '.';

const subclassSchema = new Schema({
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

const classSchema = new Schema({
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
  subclasses: [subclassSchema],
});

/*classSchema.pre('find', function (next) {
    this.populate('subclasses.subclass');
    next();
})*/

classSchema.pre('validate', function (next: Function) {
  if (!this.subclasses) next();
  let unique = [];

  for (let i = 0, l = this.subclasses.length; i < l; i++) {
    let name = this.subclasses[i].name;

    if (unique.indexOf(name) > -1) return next(new Error('Duplicated Subclass!'));
    unique.push(name);
  }

  next();
});

const Classes: ClassModel = model('Class', classSchema);
//const Subclasses = model('Subclass')
//const Subclass = mongoose.model('Subclass', subclassSchema);
export default Classes;
