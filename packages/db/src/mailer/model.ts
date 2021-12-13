import { MailModel } from '.';
import { Schema, model } from 'mongoose';
import { config } from 'dotenv';
config();

const mailSchema = new Schema({
  name: {
    type: String,
    required: true,
    unique: true,
  },
  created: {
    type: Date,
    required: true,
    default: Date.now,
    expires: 3600,
  },
});

const Mails: MailModel = model('Mail', mailSchema);
export default Mails;
