import { Schema } from 'mongoose';

/**
 * Audit Type
 */
export interface Audit {
  /**
   * When the audit was created.
   */
  created: Date;
  /**
   * Who did the action that triggered the audit.
   */
  member: string;
  /**
   * What action was taken.
   */
  action: string;
  /**
   * Other data about the action.
   */
  other: string;
}

/**
 * @ignore
 */
export const AuditSchema = new Schema({
  created: {
    type: Date,
    required: true,
    default: Date.now,
    expires: '30d',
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

export default AuditSchema;
