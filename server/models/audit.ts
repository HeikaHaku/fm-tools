import mongoose, { type Model, Schema, models } from 'mongoose';

const AuditSchema = new Schema<Audit>({
  created: { type: Date, required: true, expires: '30d', default: Date.now },
  member: { type: String, required: true },
  action: { type: String, required: true },
  other: String,
});

const AuditModel: Model<Audit> =
  models.Audit || mongoose.model<Audit>('Audit', AuditSchema, 'audit');

export default AuditModel;
