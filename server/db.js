import mongoose from 'mongoose';

let pending = null;
export default function connectDB() {
  if (mongoose.connection.readyState === 1) return Promise.resolve();
  if (!pending) {
    pending = mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 8000 })
      .then(() => console.log('MongoDB connected'))
      .catch((e) => { pending = null; throw e; });
  }
  return pending;
}
