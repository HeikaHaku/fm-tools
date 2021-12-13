import { Document, Model } from 'mongoose';

declare type Mail = {
  name: string;
  created: Date;
} & Document;

// https://i.imgur.com/0A8O4qR.png
declare type MailModel = Model<Mail>;
