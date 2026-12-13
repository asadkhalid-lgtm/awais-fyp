import { Router } from 'express';
import bcrypt from 'bcryptjs';
import { User } from '../models/index.js';
import { signToken } from '../middleware/auth.js';

const r = Router();
const publicUser = (u) => ({ id: u._id, email: u.email, role: u.role, registrationStatus: u.registrationStatus, semester: u.semester });

r.post('/register', async (req, res) => {
  const { email, password, confirmPassword } = req.body;
  if (!email || !password || !confirmPassword) return res.status(400).json({ message: 'All fields are required.' });
  if (password.length < 6) return res.status(400).json({ message: 'Password must be at least 6 characters long.' });
  if (password !== confirmPassword) return res.status(400).json({ message: 'Passwords do not match.' });
  if (await User.findOne({ email: email.toLowerCase() })) return res.status(409).json({ message: 'User with this email already exists.' });
  const user = await User.create({ email, password: await bcrypt.hash(password, 10) });
  res.status(201).json({ message: 'Registration successful!', userId: user._id });
});

const login = (role) => async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ message: 'Both email and password are required.' });
  const user = await User.findOne({ email: email.toLowerCase() });
  if (!user || user.role !== role || !(await bcrypt.compare(password, user.password)))
    return res.status(401).json({ message: 'Invalid credentials.' });
  res.json({ message: 'Sign in successful!', token: signToken(user), user: publicUser(user) });
};
r.post('/login', login('student'));
r.post('/admin-login', login('admin'));

export default r;
