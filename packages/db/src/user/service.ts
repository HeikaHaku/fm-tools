import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, HydratedDocument } from 'mongoose';
import { User } from './schema';

/**
 * User service
 */
@Injectable()
export class UserService {
  /**
   * Initializes the UserService.
   * @param userModel
   */
  constructor(@InjectModel('User') private userModel: Model<User>) {}

  /**
   * Finds one or more Users in the database.
   * @param query
   * @returns
   */
  async find(query: any) {
    return this.userModel.find(query).exec();
  }

  /**
   * Finds all Users.
   * @returns
   */
  async findAll() {
    return this.userModel.find().exec();
  }

  /**
   * Finds a single user by Username, Email, or Id.
   * @param query
   * @returns
   */
  async findOne(query: string) {
    return this.userModel.findOne({ $or: [{ email: query }, { name: query }, { _id: query }] }).exec();
  }

  /**
   * Creates a User and adds it to the database.
   * @param user
   * @returns
   */
  async create(user: Partial<User>) {
    return this.userModel.create(user);
  }

  /**
   * Updates a user in the database.
   * @param user
   * @returns
   */
  async update(user: Partial<HydratedDocument<User>>) {
    return this.userModel.findByIdAndUpdate(user._id, user, { new: true }).exec();
  }

  /**
   * Deletes a user from the database.
   * @param id
   * @returns
   */
  async delete(id: string) {
    return this.userModel.findByIdAndDelete(id).exec();
  }
}
