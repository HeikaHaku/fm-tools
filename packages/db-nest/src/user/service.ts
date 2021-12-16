import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, user } from './schema';

@Injectable()
export class UserService {
  constructor(@InjectModel(user.name) private userModel: Model<User>) {}

  async find(query: any) {
    return this.userModel.find(query).exec();
  }

  async findAll() {
    return this.userModel.find().exec();
  }

  async findOne(query: any) {
    return this.userModel.findOne(query).exec();
  }

  async create(user: Partial<User>) {
    return new this.userModel(user).save();
  }

  async createWithoutSave(user: Partial<User>) {
    return new this.userModel(user);
  }

  async update(user: Partial<User>) {
    return this.userModel.findByIdAndUpdate(user._id, user, { new: true }).exec();
  }

  async delete(id: string) {
    return this.userModel.findByIdAndDelete(id).exec();
  }

  async findByEmail(email: string) {
    return this.userModel.findOne({ email: email }).exec();
  }

  async findById(id: string) {
    return this.userModel.findById(id).exec();
  }

  async findByUsername(username: string) {
    return this.userModel.findOne({ username: username }).exec();
  }

  async findByEmailOrUsername(email: string, username: string) {
    return this.userModel.findOne({ $or: [{ email: email }, { username: username }] }).exec();
  }
}
