import 'dotenv/config';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { User, Subject, Timetable } from './models/index.js';
import { degreePrograms } from './data/degreePrograms.js';

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
const START = '09:00', END = '12:00'; // one 3-hour class per day

// Mon..Fri -> one subject each (subjects already sorted by code)
const weekRows = (program, semester, subs) => days.map((day, d) => {
  const sub = subs[d % subs.length];
  return { program, semester, day, startTime: START, endTime: END, subject: sub.name, teacher: sub.teacher, room: `Room ${100 + semester}` };
});

await mongoose.connect(process.env.MONGO_URI);

// Admin
const email = process.env.ADMIN_EMAIL.toLowerCase();
if (!(await User.findOne({ email }))) {
  await User.create({ email, password: await bcrypt.hash(process.env.ADMIN_PASSWORD, 10), role: 'admin', registrationStatus: 'approved' });
  console.log('Admin created:', email);
} else console.log('Admin already exists');

// `npm run seed:timetable` -> wipe and rebuild ALL timetables (1 subject/day, 3 hours) from current subjects
if (process.argv.includes('--reset-timetable')) {
  await Timetable.deleteMany({});
  for (const program of await Subject.distinct('program'))
    for (const semester of await Subject.distinct('semester', { program })) {
      const subs = await Subject.find({ program, semester }).sort('code');
      if (subs.length) await Timetable.insertMany(weekRows(program, semester, subs));
    }
  console.log('Timetables rebuilt');
  await mongoose.disconnect();
  process.exit(0);
}

// Subjects + a starter timetable generated from the scheme of studies (edit later from admin panel)
for (const p of degreePrograms) {
  const program = p.program;
  if (!(await Subject.countDocuments({ program }))) {
    for (const s of p.schemeOfStudies) {
      const subs = await Subject.insertMany(s.courses.map((name, i) => ({
        program, semester: s.semester, name, code: `${p.id.toUpperCase()}-${s.semester}0${i + 1}`, creditHours: 3,
      })));
      await Timetable.insertMany(weekRows(program, s.semester, subs));
    }
    console.log('Seeded:', program);
  }
}
await mongoose.disconnect();
