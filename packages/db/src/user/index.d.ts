import { Model, Document } from 'mongoose';
import { User } from '@fm-tools/core';

export declare type UserModel = Model<User> & {
  findByCredentials: (username: string, password: string) => Promise<User>;
};
