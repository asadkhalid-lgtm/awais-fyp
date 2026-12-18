import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { User, StudentDetail, Subject, Timetable, Notice, Attendance, Result, Fee, Notification } from '../models/index.js';
import { notify, onAttendanceBulk, onResultsBulk, onNotice, onTimetable, onFee, onResult, onAttendance } from '../notify.js';

const r = Router();
r.use(requireAuth('admin'));

r.get('/stats', async (_req, res) => {
  const [users, details, subjects, timetable, notices, att, results, fees] = await Promise.all([
    User.find({ role: 'student' }).select('registrationStatus semester createdAt').lean(),
    StudentDetail.find().select('user programSelection').lean(),
    Subject.find().select('program').lean(), Timetable.countDocuments(), Notice.countDocuments(),
    Attendance.find().lean(), Result.find().lean(), Fee.find().lean(),
  ]);
  const count = (arr, key) => arr.reduce((m, x) => { const k = typeof key === 'function' ? key(x) : x[key]; m[k] = (m[k] || 0) + 1; return m; }, {});
  const status = count(users, 'registrationStatus');
  const ids = new Set(users.map((u) => String(u._id)));
  const byProgram = count(details.filter((d) => ids.has(String(d.user))), 'programSelection');
  const bySemester = count(users.filter((u) => u.registrationStatus === 'approved'), 'semester');
  const subjectsByProgram = count(subjects, 'program');

  const months = [...Array(6)].map((_, i) => { const d = new Date(); d.setMonth(d.getMonth() - (5 - i), 1); return { key: `${d.getFullYear()}-${d.getMonth()}`, label: d.toLocaleString('en', { month: 'short' }), value: 0 }; });
  users.forEach((u) => { const d = new Date(u.createdAt); const m = months.find((x) => x.key === `${d.getFullYear()}-${d.getMonth()}`); if (m) m.value++; });

  const attended = att.reduce((s, a) => s + a.attended, 0), held = att.reduce((s, a) => s + a.totalClasses, 0);
  const perStudent = {};
  att.forEach((a) => { const p = (perStudent[a.student] ||= { a: 0, t: 0 }); p.a += a.attended; p.t += a.totalClasses; });
  const below75 = Object.values(perStudent).filter((p) => p.t && (p.a / p.t) * 100 < 75).length;

  const totals = results.map((r) => r.midterm + r.sessional + r.final);
  const grade = (p) => (p >= 80 ? 'A' : p >= 70 ? 'B' : p >= 60 ? 'C' : p >= 50 ? 'D' : 'F');
  const grades = { A: 0, B: 0, C: 0, D: 0, F: 0 };
  totals.forEach((p) => grades[grade(p)]++);

  const sum = (arr) => arr.reduce((s, f) => s + f.amount, 0);
  const paid = fees.filter((f) => f.status === 'paid'), unpaid = fees.filter((f) => f.status !== 'paid');
  res.json({
    students: users.length, pending: status.pending || 0, approved: status.approved || 0, incomplete: status.incomplete || 0,
    subjects: subjects.length, timetable, notices,
    byProgram, bySemester, subjectsByProgram, monthly: months.map(({ label, value }) => ({ label, value })),
    attendance: { avg: held ? Math.round((attended / held) * 100) : 0, records: att.length, studentsBelow75: below75 },
    results: { records: results.length, avg: totals.length ? Math.round(totals.reduce((s, n) => s + n, 0) / totals.length) : 0, passRate: totals.length ? Math.round((totals.filter((n) => n >= 50).length / totals.length) * 100) : 0, grades },
    fees: { paid: sum(paid), unpaid: sum(unpaid), paidCount: paid.length, unpaidCount: unpaid.length },
  });
});

r.get('/students', async (_req, res) => {
  const users = await User.find({ role: 'student' }).select('-password').sort('-createdAt').lean();
  const details = await StudentDetail.find({ user: { $in: users.map((u) => u._id) } }).lean();
  const map = Object.fromEntries(details.map((d) => [String(d.user), d]));
  res.json(users.map((u) => ({ ...u, studentDetail: map[String(u._id)] || null })));
});

r.patch('/students/:id/status', async (req, res) => {
  const { newStatus, semester } = req.body;
  if (!['incomplete', 'pending', 'approved'].includes(newStatus)) return res.status(400).json({ message: 'Invalid status.' });
  const update = { registrationStatus: newStatus };
  if (semester) update.semester = Number(semester);
  const user = await User.findOneAndUpdate({ _id: req.params.id, role: 'student' }, update, { new: true }).select('-password');
  if (!user) return res.status(404).json({ message: 'Student not found.' });
  const text = { approved: ['Registration approved', `Your registration was approved. You are in semester ${user.semester}.`], incomplete: ['Registration needs attention', 'Your registration was marked incomplete. Please update and resubmit your details.'], pending: ['Registration under review', 'Your registration is waiting for approval.'] }[newStatus];
  await notify(user._id, { type: 'status', title: text[0], message: text[1] });
  res.json({ message: `Status updated to ${newStatus}`, user });
});

r.patch('/students/:id/semester', async (req, res) => {
  const semester = Number(req.body.semester);
  if (!(semester >= 1 && semester <= 8)) return res.status(400).json({ message: 'Semester must be 1-8.' });
  const user = await User.findOneAndUpdate({ _id: req.params.id, role: 'student' }, { semester }, { new: true }).select('-password');
  if (user) await notify(user._id, { type: 'status', title: 'Semester updated', message: `You have been moved to semester ${semester}.` });
  res.json({ message: 'Semester updated', user });
});

r.delete('/students/:id', async (req, res) => {
  const id = req.params.id;
  await Promise.all([StudentDetail.deleteOne({ user: id }), Attendance.deleteMany({ student: id }), Result.deleteMany({ student: id }), Fee.deleteMany({ student: id }), Notification.deleteMany({ user: id })]);
  await User.deleteOne({ _id: id, role: 'student' });
  res.json({ message: 'Student deleted.' });
});

r.post('/subjects/teachers', async (req, res) => {
  const { entries } = req.body;
  if (!Array.isArray(entries) || !entries.length) return res.status(400).json({ message: 'No subjects to update.' });
  const subs = await Subject.find({ _id: { $in: entries.map((e) => e.subject) } }).lean();
  const byId = Object.fromEntries(subs.map((s) => [String(s._id), s]));
  const ops = [], ttOps = [];
  for (const e of entries) {
    const s = byId[String(e.subject)]; if (!s) continue;
    const teacher = String(e.teacher || '').trim();
    if (teacher === (s.teacher || '')) continue;
    ops.push({ updateOne: { filter: { _id: s._id }, update: { $set: { teacher } } } });
    ttOps.push({ updateMany: { filter: { program: s.program, semester: s.semester, subject: s.name }, update: { $set: { teacher } } } });
  }
  if (!ops.length) return res.json({ message: 'No changes to save.' });
  await Subject.bulkWrite(ops);
  await Timetable.bulkWrite(ttOps);
  res.json({ message: `Teacher updated for ${ops.length} subject(s).` });
});

r.post('/attendance/bulk', async (req, res) => {
  const { student, entries } = req.body;
  if (!student || !Array.isArray(entries)) return res.status(400).json({ message: 'Student and attendance are required.' });
  if (!(await User.exists({ _id: student, role: 'student' }))) return res.status(404).json({ message: 'Student not found.' });
  const ops = [], saved = [];
  for (const e of entries) {
    if (e.totalClasses === '' && e.attended === '') continue;
    const total = Number(e.totalClasses || 0), att = Number(e.attended || 0);
    if ([total, att].some((n) => Number.isNaN(n) || n < 0)) return res.status(400).json({ message: 'Attendance numbers must be 0 or more.' });
    if (att > total) return res.status(400).json({ message: 'Attended classes cannot be more than total classes.' });
    ops.push({ updateOne: { filter: { student, subject: e.subject }, update: { $set: { totalClasses: total, attended: att } }, upsert: true } });
    saved.push({ subject: e.subject, totalClasses: total, attended: att });
  }
  if (!ops.length) return res.status(400).json({ message: 'Enter attendance for at least one subject.' });
  await Attendance.bulkWrite(ops);
  await onAttendanceBulk(student, saved);
  res.json({ message: `${ops.length} attendance record(s) saved.` });
});

r.post('/results/bulk', async (req, res) => {
  const { student, entries } = req.body;
  if (!student || !Array.isArray(entries)) return res.status(400).json({ message: 'Student and marks are required.' });
  if (!(await User.exists({ _id: student, role: 'student' }))) return res.status(404).json({ message: 'Student not found.' });
  const ops = [];
  for (const e of entries) {
    const m = ['midterm', 'sessional', 'final'].map((k) => Number(e[k] || 0));
    if (e.midterm === '' && e.sessional === '' && e.final === '') continue;
    if (m.some((n) => Number.isNaN(n) || n < 0) || m.reduce((a, b) => a + b, 0) > 100) return res.status(400).json({ message: 'Marks must be 0 or more and the total of each subject cannot exceed 100.' });
    ops.push({ updateOne: { filter: { student, subject: e.subject }, update: { $set: { midterm: m[0], sessional: m[1], final: m[2] } }, upsert: true } });
  }
  if (!ops.length) return res.status(400).json({ message: 'Enter marks for at least one subject.' });
  await Result.bulkWrite(ops);
  await onResultsBulk(student, ops.length);
  res.json({ message: `${ops.length} result(s) saved.` });
});

const crud = (path, Model, { populate = '', sort = '-createdAt', after, key } = {}) => {
  r.get(`/${path}`, async (req, res) => {
    const filter = Object.fromEntries(Object.entries(req.query).filter(([, v]) => v !== '' && v !== undefined));
    res.json(await Model.find(filter).populate(populate).sort(sort));
  });
  r.post(`/${path}`, async (req, res) => {
    try {
      if (key) {
        const r = await Model.findOneAndUpdate(Object.fromEntries(key.map((k) => [k, req.body[k]])), req.body, { upsert: true, new: true, runValidators: true, setDefaultsOnInsert: true, includeResultMetadata: true });
        if (after) await after(r.value, r.lastErrorObject?.updatedExisting ? {} : undefined);
        return res.status(r.lastErrorObject?.updatedExisting ? 200 : 201).json(r.value);
      }
      const doc = await Model.create(req.body); if (after) await after(doc); res.status(201).json(doc);
    } catch (e) { res.status(400).json({ message: e.message }); }
  });
  r.put(`/${path}/:id`, async (req, res) => {
    try {
      const before = after ? await Model.findById(req.params.id).lean() : null;
      const doc = await Model.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
      if (after && doc) await after(doc, before);
      res.json(doc);
    } catch (e) { res.status(400).json({ message: e.message }); }
  });
  r.delete(`/${path}/:id`, async (req, res) => { await Model.findByIdAndDelete(req.params.id); res.json({ message: 'Deleted.' }); });
};
crud('subjects', Subject, { sort: 'program semester code' });
crud('timetable', Timetable, { sort: 'program semester day startTime', after: onTimetable, key: ['program', 'semester', 'day', 'startTime', 'subject'] });
crud('notices', Notice, { after: (n, before) => !before && onNotice(n) });
crud('attendance', Attendance, { populate: [{ path: 'student', select: 'email' }, { path: 'subject', select: 'name code' }], after: onAttendance, key: ['student', 'subject'] });
crud('results', Result, { populate: [{ path: 'student', select: 'email' }, { path: 'subject', select: 'name code' }], after: onResult, key: ['student', 'subject'] });
crud('fees', Fee, { populate: { path: 'student', select: 'email' }, after: onFee });

export default r;
