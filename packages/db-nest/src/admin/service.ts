import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Audit, audit } from './schema';

@Injectable()
export class AuditService {
  constructor(@InjectModel(audit.name) private readonly auditModel: Model<Audit>) {}

  async create(audit: Partial<Audit>) {
    return this.auditModel.create(audit);
  }

  async createWithoutSave(audit: Partial<Audit>) {
    return new this.auditModel(audit);
  }

  async findAll() {
    return this.auditModel.find().exec();
  }

  async findOne(id: string) {
    return this.auditModel.findById(id).exec();
  }
}
