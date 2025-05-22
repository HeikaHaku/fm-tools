import { type FilterQuery, type Model, Types } from 'mongoose';

export function idOrName<T>(id: string, fieldName: string, model: Model<T>) {
  return Types.ObjectId.isValid(id) && new Types.ObjectId(id).toString() === id
    ? model.findById(id)
    : model.findOne({ [fieldName]: id } as FilterQuery<T>);
}

export function idOrNameQuery<T>(id: string, fieldName: string) {
  return Types.ObjectId.isValid(id) && new Types.ObjectId(id).toString() === id
    ? ([{ [fieldName]: id }, { _id: id }] as FilterQuery<T>[])
    : ([{ [fieldName]: id }] as FilterQuery<T>[]);
}
