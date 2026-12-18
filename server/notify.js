import { User, StudentDetail, Subject, Notification } from './models/index.js';

const KEEP = 100;
const safe = (fn) => async (...a) => { try { return await fn(...a); } catch (e) { console.error('Notification error:', e.message); } };

export const notify = safe(async (user, { type, title, message = '', link = '' }) => {
  await Notification.create({ user, type, title, message, link });
  const old = await Notification.find({ user }).sort('-createdAt').skip(KEEP).select('_id').lean();
  if (old.length) await Notification.deleteMany({ _id: { $in: old.map((o) => o._id) } });
});

export const notifyMany = safe(async (users, payload) => {
  if (users.length) await Notification.insertMany(users.map((user) => ({ user, ...payload })));
});

const approvedStudents = async ({ program, semester }) => {
  const d = await StudentDetail.find(program && program !== 'All' ? { programSelection: program } : {}).select('user').lean();
  const q = { _id: { $in: d.map((x) => x.user) }, role: 'student', registrationStatus: 'approved' };
  if (semester) q.semester = Number(semester);
  return (await User.find(q).select('_id').lean()).map((u) => u._id);
};

const fmtDate = (d) => (d ? new Date(d).toLocaleDateString('en-GB') : 'not set');

export const onNotice = safe(async (n) => notifyMany(await approvedStudents(n), { type: 'notice', title: `New notice: ${n.title}`, message: n.body.slice(0, 160), link: 'notices' }));
export const onTimetable = safe(async (t) => notifyMany(await approvedStudents(t), { type: 'timetable', title: 'Timetable updated', message: `${t.subject}: ${t.day}, ${t.startTime} - ${t.endTime}${t.room ? ` (${t.room})` : ''}`, link: 'timetable' }));
export const onFee = safe(async (fee, before) => {
  if (before && before.status !== 'paid' && fee.status === 'paid') return notify(fee.student, { type: 'fee', title: 'Fee payment received', message: `${fee.title}: PKR ${fee.amount.toLocaleString()} marked as paid.`, link: 'fees' });
  return notify(fee.student, { type: 'fee', title: before ? 'Fee challan updated' : 'New fee challan issued', message: `${fee.title}: PKR ${fee.amount.toLocaleString()}, due ${fmtDate(fee.dueDate)}.`, link: 'fees' });
});
export const onResult = safe(async (r, before) => {
  const s = await Subject.findById(r.subject).select('name').lean();
  return notify(r.student, { type: 'result', title: before ? 'Result updated' : 'Result published', message: `${s?.name || 'Subject'}: ${r.midterm + r.sessional + r.final} / 100 marks.`, link: 'results' });
});
export const onAttendance = safe(async (a) => {
  const s = await Subject.findById(a.subject).select('name').lean();
  const pct = a.totalClasses ? Math.round((a.attended / a.totalClasses) * 100) : 0;
  await notify(a.student, { type: 'attendance', title: 'Attendance updated', message: `${s?.name || 'Subject'}: ${a.attended} of ${a.totalClasses} classes (${pct}%).`, link: 'attendance' });
  if (a.totalClasses && pct < 75) await notify(a.student, { type: 'attendance', title: 'Low attendance warning', message: `Your attendance in ${s?.name || 'a subject'} is ${pct}%, below the required 75%.`, link: 'attendance' });
});
export const onResultsBulk = safe(async (student, count) => notify(student, { type: 'result', title: 'Results published', message: `Results for ${count} subject${count > 1 ? 's' : ''} have been published.`, link: 'results' }));
export const onAttendanceBulk = safe(async (student, saved) => {
  const subs = await Subject.find({ _id: { $in: saved.map((s) => s.subject) } }).select('name').lean();
  const name = Object.fromEntries(subs.map((s) => [String(s._id), s.name]));
  await notify(student, { type: 'attendance', title: 'Attendance updated', message: `Attendance was updated for ${saved.length} subject${saved.length > 1 ? 's' : ''}.`, link: 'attendance' });
  const low = saved.filter((s) => s.totalClasses && (s.attended / s.totalClasses) * 100 < 75).map((s) => `${name[String(s.subject)] || 'Subject'} (${Math.round((s.attended / s.totalClasses) * 100)}%)`);
  if (low.length) await notify(student, { type: 'attendance', title: 'Low attendance warning', message: `Below the required 75%: ${low.join(', ')}.`, link: 'attendance' });
});
