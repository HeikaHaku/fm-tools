import { type FilterQuery, type Model, Types } from 'mongoose';

export function idOrName<T>(id: string, fieldName: string, model: Model<T>) {
  if (!id || !fieldName) {
    throw new Error('Both id and fieldName are required');
  }

  return Types.ObjectId.isValid(id)
    ? model.findById(id)
    : model.findOne({ [fieldName]: id } as FilterQuery<T>);
}

export function idOrNameQuery<T>(id: string, fieldName: string) {
  if (!id || !fieldName) {
    throw new Error('Both id and fieldName are required');
  }

  return Types.ObjectId.isValid(id) && new Types.ObjectId(id).toString() === id
    ? ([{ [fieldName]: id }, { _id: id }] as FilterQuery<T>[])
    : ([{ [fieldName]: id }] as FilterQuery<T>[]);
}
