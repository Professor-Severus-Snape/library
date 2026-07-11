import mongoose from 'mongoose';
import config from '../config/index.js';

export const connectMongoDB = async() => {
  console.log('Connecting to MongoDB...');
  await mongoose.connect(config.DB, { serverSelectionTimeoutMS: 5000 });
  console.log('MongoDB connected.');
};

// Обработка падения mongoDB уже после успешного запуска:
mongoose.connection.on('error', (err) => {
  console.error('Mongo crashed:', err);
  process.exit(1);
});
