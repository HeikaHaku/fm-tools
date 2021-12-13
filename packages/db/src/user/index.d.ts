import { Model, Document } from 'mongoose';
import { Character } from '../characters';

declare type Currency = 'Bits' | 'Digitokens';

declare type User = {
  name: string;
  email: string;
  password?: string;
  role: 'Root' | 'Admin' | 'Staff' | 'Member';
  characters: Character[];
  currencies: {
    [key in Currency]: number;
  };
  updated: Date;

  generateAuthToken: () => Promise<string>;
  generateAccountToken: (date: Date, data: any) => Promise<string>;
} & Document;

declare type UserModel = Model<User> & {
  findByCredentials: (username: string, password: string) => Promise<User>;
};
