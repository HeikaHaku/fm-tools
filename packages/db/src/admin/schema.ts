import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type Audit = audit & Document;

@Schema()
export class audit {
  @Prop({ required: true, default: Date.now, expires: 60 * 60 * 24 * 30 })
  created?: Date;

  @Prop({ required: true })
  member!: string;

  @Prop({ required: true })
  action!: string;

  @Prop()
  other?: string;
}

export const AuditSchema = SchemaFactory.createForClass(audit);
