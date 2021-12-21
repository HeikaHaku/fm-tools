import { Schema } from 'mongoose';

/**
 * Mail Type
 */
export interface Mail {
  /**
   * Who the Email was sent to.
   */
  to: string;
  /**
   * When the email was sent.
   */
  created?: Date;
}

/**
 * @ignore
 */
export const MailSchema = new Schema({
  to: {
    type: String,
    required: true,
  },
  created: {
    type: Date,
    required: true,
    default: Date.now,
    expires: '1h',
  },
});
