import { Document, Model } from 'mongoose';

declare type Audit = {
  created: Date;
  member: string;
  action: string;
  other: string;
} & Document;

declare type AuditModel = Model<Audit>;
