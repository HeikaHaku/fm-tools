import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, HydratedDocument } from 'mongoose';
import { Formula, PowerLevel } from './schema';

/**
 * Formula Service
 */
@Injectable()
export class FormulaService {
  /**
   * Constructor
   * @param formulaModel
   */
  constructor(@InjectModel('Formula') private formulaModel: Model<Formula>) {}

  /**
   * Finds a formula by name.
   * @param name
   * @returns
   */
  async findOne(name: string) {
    return this.formulaModel.findOne({ name }).exec();
  }

  /**
   * Finds all formulas.
   * @returns
   */
  async findAll() {
    return this.formulaModel.find().exec();
  }

  /**
   * Creates a formula.
   * @param data
   * @returns
   */
  async create(data: Formula) {
    return this.formulaModel.create(data);
  }

  /**
   * Updates a formula.
   * @param name
   * @param data
   * @returns
   */
  async update(name: string, data: Formula) {
    return this.formulaModel.findOneAndUpdate({ name }, data, { new: true }).exec();
  }

  /**
   * Deletes a formula.
   * @param name
   * @returns
   */
  async delete(name: string) {
    return this.formulaModel.findOneAndDelete({ name }).exec();
  }

  /**
   * Creates a function from a formula, runs it, and returns the result.
   * @param formula
   * @param data
   * @returns
   */
  async evaluate(formula: Formula, ...data: any[]) {
    return new Function(`return ${formula.formula}`)(...data);
  }

  /**
   * Creates a function from a formula, runs it, and returns the result.
   * @param name
   * @param data
   * @returns
   */
  async evaluateByName(name: string, ...data: any[]) {
    const formula = await this.findOne(name);
    if (!formula) return null;
    return this.evaluate(formula, ...data);
  }
}

/**
 * Power Level Service
 */
@Injectable()
export class PLService {
  /**
   * Constructor
   * @param plModel
   */
  constructor(@InjectModel('PL') private plModel: Model<PowerLevel>) {}

  /**
   * Finds a power level by name.
   * @param name
   * @returns
   */
  async findOne(name: string) {
    return this.plModel.findOne({ name }).exec();
  }

  /**
   * Finds all power levels.
   * @returns
   */
  async findAll() {
    return this.plModel.find().exec();
  }

  /**
   * Creates a power level.
   * @param data
   * @returns
   */
  async create(data: PowerLevel) {
    return this.plModel.create(data);
  }

  /**
   * Updates a power level.
   * @param name
   * @param data
   * @returns
   */
  async update(name: string, data: PowerLevel) {
    return this.plModel.findOneAndUpdate({ name }, data, { new: true }).exec();
  }

  /**
   * Delete a power level.
   * @param name
   * @returns
   */
  async delete(name: string) {
    return this.plModel.findOneAndDelete({ name }).exec();
  }
}
