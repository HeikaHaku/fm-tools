import mongoose from 'mongoose';
import dotenv from 'dotenv';
/* eslint-disable @typescript-eslint/no-unused-vars */
const config = dotenv.config();

const mongoDB = `mongodb://localhost/fm-shop`;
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

const conn = mongoose.connection;

conn.on('error', console.error.bind(console, 'MongoDB connection error:'));

//module.exports = db;
export default conn;
export const { db } = conn;
