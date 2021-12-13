import { model, Schema } from 'mongoose';
import { hash, compare } from 'bcryptjs';
import { sign } from 'jsonwebtoken';
import { config } from 'dotenv';
config();
const SECRET = process.env.SECRET || 'secret'; // Failsafe if secret is missing.
import characterSchema from '../characters/model';
import { UserModel } from '.';

export const userSchema = new Schema({
  name: {
    type: String,
    required: [true, 'Please include your username.'],
    unique: true,
  },
  email: {
    type: String,
    required: [true, 'Please include your email.'],
  },
  password: {
    type: String,
    required: [true, 'Please include your password.'],
  },
  role: {
    type: String,
    enum: ['Root', 'Admin', 'Staff', 'Member'],
    default: 'Member',
  },
  characters: [characterSchema],
  currencies: {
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
  },
  updated: {
    type: Date,
  },
});

userSchema.pre('save', async function (next) {
  const user = this;
  if (user.isModified('password')) {
    user.password = await hash(user.password, 10);
  }
  user.updated = new Date();
  next();
});

userSchema.methods.generateAuthToken = async function () {
  const user = this;
  const secret = Buffer.from(SECRET, 'base64');
  const token = sign(
    {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role || '',
      updated: user.updated,
    },
    secret,
    {
      expiresIn: '7d',
    }
  );
  return token;
};

userSchema.methods.generateAccountToken = async function (date: Date, data) {
  const user = this;
  const secret = Buffer.from(`${user._id.toString()}-${SECRET}-${user.password}-${date}`, 'base64');
  const token = sign(data, secret, { expiresIn: '1h' });

  return token;
};

userSchema.statics.findByCredentials = async (username, password) => {
  const user = await Users.findOne({
    name: username,
  });
  if (!user) throw new Error('Invalid login details.');
  const isPasswordMatch = await compare(password, user.password || '');
  if (!isPasswordMatch) throw new Error('Invalid login details.');
  return user;
};

const Users: UserModel = model('User', userSchema) as UserModel;
export default Users;
