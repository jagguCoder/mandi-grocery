import mongoose from 'mongoose';

export async function connectDB() {
  const uri = process.env.MONGO_URI;
  if (!uri) throw new Error('MONGO_URI is not set in server/.env');

  mongoose.set('strictQuery', true);
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 8000 });
  console.log('[db] connected to MongoDB');

  mongoose.connection.on('error', (e) => console.error('[db] error:', e.message));
  mongoose.connection.on('disconnected', () => console.warn('[db] disconnected'));
}
