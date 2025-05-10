import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';

let isConnected = false;

export async function connectMongoose() {
  if (isConnected) return;
  console.log('Connecting to database');

  try {
    const isMock = process.env.NODE_ENV !== 'production';

    let mongoUri: string;

    if (isMock) {
      const mongoServer = await MongoMemoryServer.create();
      mongoUri = mongoServer.getUri();
    } else {
      mongoUri = process.env.MONGO_URI! || '';
      if (!mongoUri)
        throw new Error('MongoDB URI is not defined in environment variables.');
    }

    await mongoose.connect(mongoUri);

    console.log('Connected to MongoDB');

    console.log('Seeding database...');
    console.time('Seeding complete');
    await seedConfig();
    await seedPowerLevels();
    await seedFormulas();
    await seedClasses();
    await seedShops();
    console.timeEnd('Seeding complete');
    isConnected = true;
  } catch (err) {
    console.error('Error', err);
  }
}
