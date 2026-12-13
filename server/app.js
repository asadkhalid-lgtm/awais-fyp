import 'dotenv/config';
import express from 'express';
import 'express-async-errors'; // async route errors -> error handler instead of hanging
import cors from 'cors';
import connectDB from './db.js';
import auth from './routes/auth.js';
import student from './routes/student.js';
import admin from './routes/admin.js';
import chat from './routes/chat.js';

const app = express();
app.set('trust proxy', 1); // behind Vercel's proxy (correct client IP for the chat rate limit)

// CLIENT_URL / ADMIN_URL can hold several comma-separated origins (no trailing slash needed)
const origins = [process.env.CLIENT_URL, process.env.ADMIN_URL].filter(Boolean)
  .flatMap((v) => v.split(',')).map((v) => v.trim().replace(/\/$/, ''));
app.use(cors({ origin: origins.length ? origins : true }));
app.use(express.json());

app.get('/', (_req, res) => res.json({ ok: true }));

app.use(async (_req, res, next) => {
  try { await connectDB(); next(); } catch (e) {
    console.error('MongoDB connection failed:', e.message);
    res.status(500).json({ message: 'Database connection failed. Check MONGO_URI and Atlas network access.' });
  }
});

app.use('/api/auth', auth);
app.use('/api/student', student);
app.use('/api/admin', admin);
app.use('/api/chat', chat);

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ message: 'Server error', error: err.message });
});

export default app;
