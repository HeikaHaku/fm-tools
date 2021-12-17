import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from './schema';

@Injectable()
export class UserService {
  constructor(@InjectModel('User') private userModel: Model<User>) {}

  async find(query: any) {
    return this.userModel.find(query).exec();
  }

  async findAll() {
    return this.userModel.find().exec();
  }

  async findOne(id: string) {
    return this.userModel.findById(id).exec();
  }

  async create(user: Partial<User>) {
    return this.userModel.create(user);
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

  async findByUsernameOrId(query: string) {
    return this.userModel.findOne({ $or: [{ username: query }, { _id: query }] }).exec();
  }

  async findByEmailOrUsername(query: string) {
    return this.userModel.findOne({ $or: [{ email: query }, { username: query }] }).exec();
  }
}
