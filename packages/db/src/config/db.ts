import mongoose from 'mongoose';
import path from 'path';
import dotenv from 'dotenv';
const config = dotenv.config();

var mongoDB = `mongodb://localhost/fm-shop`;
mongoose.connect(
  mongoDB,
  {
    user: process.env.USERNAME,
    pass: process.env.PASSWORD,
    dbName: 'admin',
  },
  (err) => {
    if (err) console.error(err);
  }
);

var conn = mongoose.connection;

conn.on('error', console.error.bind(console, 'MongoDB connection error:'));

//module.exports = db;
export default conn;
export const { db } = conn;
