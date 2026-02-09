import mongoose from 'mongoose';
import { env } from '@/config';

export const connectDatabase = async () => {
  try {
    await mongoose.connect(env.MONGODB_URI, {
      maxPoolSize: env.DB_MAX_POOL_SIZE,
      serverSelectionTimeoutMS: env.DB_SERVER_SELECTION_TIMEOUT,
      socketTimeoutMS: env.DB_SOCKET_TIMEOUT,
    });
    console.log('Successfully connected to MongoDB.');
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
    process.exit(1);
  }
};


