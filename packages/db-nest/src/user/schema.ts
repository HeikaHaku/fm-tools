import { Prop, Schema, SchemaFactory, raw } from '@nestjs/mongoose';
import mongoose, { Document } from 'mongoose';
import { hash, compare } from 'bcryptjs';
import { sign } from 'jsonwebtoken';
import { Currency } from '@fm-tools/core';
import { Role } from '../app';
import { ConfigService } from '@nestjs/config';

export type User = user & Document;

@Schema()
export class user {
  @Prop({ required: [true, 'Please include your username.'], unique: true })
  username!: string;

  @Prop({ required: [true, 'Please include your email.'] })
  email!: string;

  @Prop({ required: [true, 'Please include your password.'] })
  password!: string;

  @Prop({ enum: ['Root', 'Admin', 'Staff', 'Member'], default: 'Member' })
  role!: Role;

  @Prop({ type: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Character' }] })
  characters?: []; //Character[];

  @Prop(
    raw({
      Bits: {
        type: Number,
        required: true,
        default: 0,
      },
      Digitokens: {
        type: Number,
        required: true,
        default: 0,
      },
    }),
  )
  currencies!: Record<string, any>;

  @Prop({ default: Date.now })
  updated?: Date;

  //generateAccountToken!: CallableFunction;
}

export const UserSchema = SchemaFactory.createForClass(user);

export const UserFactory = async () => {
  const schema = UserSchema;

  schema.pre<User>('save', async function (next) {
    if (this.isModified('password')) {
      this.password = await hash(this.password, 10);
    }
    this.updated = new Date();
    next();
  });

  return schema;
};
