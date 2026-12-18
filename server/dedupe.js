import 'dotenv/config';
import mongoose from 'mongoose';
import { Timetable, Result, Attendance } from './models/index.js';

const jobs = [
  ['Timetable', Timetable, ['program', 'semester', 'day', 'startTime', 'subject']],
  ['Result', Result, ['student', 'subject']],
  ['Attendance', Attendance, ['student', 'subject']],
];
await mongoose.connect(process.env.MONGO_URI);
for (const [name, Model, keys] of jobs) {
  const groups = await Model.aggregate([{ $sort: { createdAt: 1 } }, { $group: { _id: Object.fromEntries(keys.map((k) => [k, `$${k}`])), ids: { $push: '$_id' } } }, { $match: { 'ids.1': { $exists: true } } }]);
  const remove = groups.flatMap((g) => g.ids.slice(1));
  if (remove.length) await Model.deleteMany({ _id: { $in: remove } });
  console.log(`${name}: removed ${remove.length} duplicate(s) in ${groups.length} group(s).`);
}
await mongoose.disconnect();
