import { Schema, model } from 'mongoose';
import { AuditModel } from '.';

const auditSchema = new Schema({
  created: {
    type: Date,
    required: true,
    default: Date.now,
    expires: 60 * 60 * 24 * 182,
  },
  member: {
    type: String,
    required: true,
  },
  action: {
    type: String,
    required: true,
  },
  other: {
    type: String,
  },
});

const Audits: AuditModel = model('Audit', auditSchema);
export default Audits;
