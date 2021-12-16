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
  name!: string;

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

export const UserFactory = async (config: ConfigService) => {
  const schema = UserSchema;

  schema.pre<User>('save', async function (next) {
    if (this.isModified('password')) {
      this.password = await hash(this.password, 10);
    }
    this.updated = new Date();
    next();
  });

  /*schema.methods.generateAuthToken = async function () {
    const secret = Buffer.from(config.get('secret') as string, 'base64');
    const token = sign(
      {
        _id: this._id,
        name: this.name,
        email: this.email,
        role: this.role || '',
        updated: this.updated,
      },
      secret,
      {
        expiresIn: '7d',
      },
    );
    return token;
  };

  schema.methods.generateAccountToken = async function (date: Date, data) {
    const secret = Buffer.from(`${this._id.toString()}-${config.get('secret')}-${this.password}-${date}`, 'base64');
    const token = sign(data, secret, { expiresIn: '1h' });

    return token;
  };

  schema.statics.findByCredentials = async function (username, password) {
    const user = await this.findOne({
      name: username,
    });
    if (!user) throw new Error('Invalid login details.');
    const isPasswordMatch = await compare(password, user.password || '');
    if (!isPasswordMatch) throw new Error('Invalid login details.');
    return user;
  };*/

  return schema;
};
