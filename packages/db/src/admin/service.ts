import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Audit } from './schema';

/**
 * Audit Service
 */
@Injectable()
export class AuditService {
  /**
   * Constructor
   * @param auditModel
   */
  constructor(@InjectModel('Audit') private readonly auditModel: Model<Audit>) {}

  /**
   * Create an audit.
   * @param audit
   * @returns
   */
  async create(audit: Partial<Audit>) {
    return this.auditModel.create(audit);
  }

  /**
   * Find all audits.
   * @returns
   */
  async findAll() {
    return this.auditModel.find().exec();
  }

  /**
   * Find a single audit.
   * @param id
   * @returns
   */
  async findOne(id: string) {
    return this.auditModel.findById(id).exec();
  }
}
