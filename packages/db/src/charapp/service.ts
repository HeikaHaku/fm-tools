import { Class, Subclass } from './schema';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';

/**
 * Class Service
 */
@Injectable()
export class ClassService {
  /**
   * Constructor
   * @param classModel
   */
  constructor(@InjectModel('Class') private classModel: Model<Class>) {}

  /**
   * Finds a class by name or id.
   * @param query
   * @returns
   */
  async findOne(query: string) {
    return this.classModel.findOne({ $or: [{ name: query }, { id: query }] }).exec();
  }

  /**
   * Finds all classes.
   * @returns
   */
  async findAll() {
    return this.classModel.find().exec();
  }

  /**
   * Creates a class and adds it to the database.
   * @param data
   * @returns
   */
  async create(data: Partial<Class>) {
    return this.classModel.create(data);
  }

  /**
   * Updates a class.
   * @param name
   * @param data
   * @returns
   */
  async update(name: string, data: Partial<Class>) {
    return this.classModel.findOneAndUpdate({ $or: [{ name }, { id: name }] }, data, { new: true }).exec();
  }

  /**
   * Deletes a class.
   * @param name
   * @returns
   */
  async delete(name: string) {
    return this.classModel.findOneAndDelete({ $or: [{ name }, { id: name }] }).exec();
  }
}

/**
 * Subclass Service
 */
@Injectable()
export class SubclassService {
  /**
   * Constructor
   * @param classService
   */
  constructor(private readonly classService: ClassService) {}

  /**
   * Finds a Subclass by name and class name.
   * @param className
   * @param name
   * @returns
   */
  async findOne(className: string, name: string) {
    const cls = await this.classService.findOne(className);
    if (!cls) return null;
    return cls.subclasses.find((s) => s.name === name) as Subclass & Types.Subdocument;
  }

  /**
   * Finds all Subclasses for a class.
   * @param className
   * @returns
   */
  async findAll(className: string) {
    const cls = await this.classService.findOne(className);
    if (!cls) return null;
    return cls.subclasses;
  }

  /**
   * Creates a subclass and adds it to a class.
   * @param className
   * @param data
   * @returns
   */
  async create(className: string, data: Partial<Subclass>) {
    const cls = await this.classService.findOne(className);
    if (!cls) return null;
    const subclass = cls.subclasses.create(data);
    cls.subclasses.push(subclass);
    await cls.save();
    return subclass;
  }

  /**
   * Updates a subclass.
   * @param className
   * @param name
   * @param data
   * @returns
   */
  async update(className: string, name: string, data: Partial<Subclass>) {
    const subclass = await this.findOne(className, name);
    if (!subclass) return null;
    subclass.set(data);
    await subclass.ownerDocument().save();
    return subclass;
  }

  /**
   * Delete a subclass.
   * @param className
   * @param name
   * @returns
   */
  async delete(className: string, name: string) {
    const subclass = await this.findOne(className, name);
    if (!subclass) return null;
    await subclass.remove();
    await subclass.ownerDocument().save();
    return subclass;
  }
}
