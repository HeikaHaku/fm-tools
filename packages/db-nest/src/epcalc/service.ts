import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, HydratedDocument } from 'mongoose';
import { Formula, PowerLevel } from './schema';

@Injectable()
export class FormulaService {
  constructor(@InjectModel('Formula') private formulaModel: Model<Formula>) {}

  async findOne(name: string) {
    return this.formulaModel.findOne({ name }).exec();
  }

  async findAll() {
    return this.formulaModel.find().exec();
  }

  async create(data: Formula) {
    return this.formulaModel.create(data);
  }

  async update(name: string, data: Formula) {
    return this.formulaModel.findOneAndUpdate({ name }, data, { new: true }).exec();
  }

  async delete(name: string) {
    return this.formulaModel.findOneAndDelete({ name }).exec();
  }

  async evaluate(formula: Formula, ...data: any[]) {
    return new Function(`return ${formula.formula}`)(...data);
  }

  async evaluateByName(name: string, ...data: any[]) {
    const formula = await this.findOne(name);
    if (!formula) return null;
    return this.evaluate(formula, ...data);
  }
}

@Injectable()
export class PLService {
  constructor(@InjectModel('PL') private plModel: Model<PowerLevel>) {}

  async findOne(name: string) {
    return this.plModel.findOne({ name }).exec();
  }

  async findAll() {
    return this.plModel.find().exec();
  }

  async create(data: PowerLevel) {
    return this.plModel.create(data);
  }

  async update(name: string, data: PowerLevel) {
    return this.plModel.findOneAndUpdate({ name }, data, { new: true }).exec();
  }

  async delete(name: string) {
    return this.plModel.findOneAndDelete({ name }).exec();
  }
}
