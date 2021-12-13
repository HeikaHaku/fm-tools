import { Model, Document } from 'mongoose';
import { User as FMUser } from '@fm-tools/core';

declare type User = FMUser & {
  updated: Date;

  generateAuthToken: () => Promise<string>;
  generateAccountToken: (date: Date, data: any) => Promise<string>;
} & Document;

declare type UserModel = Model<User> & {
  findByCredentials: (username: string, password: string) => Promise<User>;
};
