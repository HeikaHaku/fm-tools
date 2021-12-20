import { Class, Subclass } from './schema';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';

@Injectable()
export class ClassService {
  constructor(@InjectModel('Class') private classModel: Model<Class>) {}

  async findOne(name: string) {
    return this.classModel.findOne({ $or: [{ name }, { id: name }] }).exec();
  }

  async findAll() {
    return this.classModel.find().exec();
  }

  async create(data: Partial<Class>) {
    return this.classModel.create(data);
  }

  async update(name: string, data: Partial<Class>) {
    return this.classModel.findOneAndUpdate({ $or: [{ name }, { id: name }] }, data, { new: true }).exec();
  }

  async delete(name: string) {
    return this.classModel.findOneAndDelete({ $or: [{ name }, { id: name }] }).exec();
  }
}

@Injectable()
export class SubclassService {
  constructor(private readonly classService: ClassService) {}

  async findOne(className: string, name: string) {
    const cls = await this.classService.findOne(className);
    if (!cls) return null;
    return cls.subclasses.find((s) => s.name === name) as Subclass & Types.Subdocument;
  }

  async findAll(className: string) {
    const cls = await this.classService.findOne(className);
    if (!cls) return null;
    return cls.subclasses;
  }

  async create(className: string, data: Partial<Subclass>) {
    const cls = await this.classService.findOne(className);
    if (!cls) return null;
    const subclass = cls.subclasses.create(data);
    cls.subclasses.push(subclass);
    await cls.save();
    return subclass;
  }

  async update(className: string, name: string, data: Partial<Subclass>) {
    const subclass = await this.findOne(className, name);
    if (!subclass) return null;
    subclass.set(data);
    await subclass.ownerDocument().save();
    return subclass;
  }

  async delete(className: string, name: string) {
    const subclass = await this.findOne(className, name);
    if (!subclass) return null;
    await subclass.remove();
    await subclass.ownerDocument().save();
    return subclass;
  }
}
