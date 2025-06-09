import mongoose, { type Model, Schema, model } from 'mongoose';

const AuditSchema = new Schema<Audit>({
  created: {
    type: Date,
    required: true,
    expires: '30d',
    default: () => new Date(),
  },
  member: { type: String, required: true },
  action: { type: String, required: true },
  other: String,
});

const AuditModel: Model<Audit> =
  mongoose.models.Audit || model<Audit>('Audit', AuditSchema, 'audit');

export default AuditModel;
