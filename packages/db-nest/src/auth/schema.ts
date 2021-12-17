import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type Mail = mail & Document;

@Schema()
export class mail {
  @Prop({ required: true })
  to!: string;

  @Prop({ required: true, default: Date.now, expires: 3600 })
  created?: Date;
}

export const MailSchema = SchemaFactory.createForClass(mail);
