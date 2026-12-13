import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { StudentDetail, Subject, Timetable, Notice, Attendance, Result, Fee } from '../models/index.js';

const r = Router();
r.use(requireAuth('student'));

// Student sees only data of their own program + semester, and only once approved.
const approvedOnly = async (req, res, next) => {
  if (req.user.registrationStatus !== 'approved') return res.status(403).json({ message: 'Registration not approved yet.' });
  req.detail = await StudentDetail.findOne({ user: req.user._id });
  if (!req.detail) return res.status(403).json({ message: 'Student details missing.' });
  req.scope = { program: req.detail.programSelection, semester: req.user.semester };
  next();
};

r.get('/me', async (req, res) => {
  const detail = await StudentDetail.findOne({ user: req.user._id });
  res.json({ user: req.user, studentDetails: detail });
});

r.post('/details', async (req, res) => {
  const b = req.body;
  const need = ['fullName', 'fatherName', 'phone', 'matricMarks', 'intermediateMarks', 'address', 'highSchoolMarks', 'programSelection'];
  if (need.some((k) => b[k] === undefined || b[k] === '')) return res.status(400).json({ message: 'All fields are required.' });
  if (req.user.registrationStatus === 'approved') return res.status(400).json({ message: 'Already approved.' });
  const data = Object.fromEntries(need.map((k) => [k, b[k]]));
  const detail = await StudentDetail.findOneAndUpdate({ user: req.user._id }, data, { upsert: true, new: true, runValidators: true });
  req.user.registrationStatus = 'pending';
  await req.user.save();
  res.json({ message: 'Details submitted. Awaiting approval.', studentDetail: detail, newStatus: 'pending' });
});

r.use(approvedOnly);
const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

r.get('/timetable', async (req, res) => {
  const rows = await Timetable.find(req.scope).lean();
  rows.sort((a, b) => days.indexOf(a.day) - days.indexOf(b.day) || a.startTime.localeCompare(b.startTime));
  res.json(rows);
});
r.get('/subjects', async (req, res) => res.json(await Subject.find(req.scope).sort('code name')));
r.get('/notices', async (req, res) => {
  const { program, semester } = req.scope;
  res.json(await Notice.find({ program: { $in: ['All', program] }, semester: { $in: [0, semester] } }).sort('-createdAt'));
});
r.get('/attendance', async (req, res) => res.json(await Attendance.find({ student: req.user._id }).populate('subject', 'name code semester')));
r.get('/results', async (req, res) => res.json(await Result.find({ student: req.user._id }).populate('subject', 'name code creditHours semester')));
r.get('/fees', async (req, res) => res.json(await Fee.find({ student: req.user._id }).sort('-createdAt')));

export default r;
