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

  if (Types.ObjectId.isValid(id)) {
    // Validate that the ObjectId string representation matches input
    const objectId = new Types.ObjectId(id);
    if (objectId.toString() === id) {
      return [{ _id: id }, { [fieldName]: id }] as FilterQuery<T>[];
    }
  }
  return [{ [fieldName]: id }] as FilterQuery<T>[];
}
