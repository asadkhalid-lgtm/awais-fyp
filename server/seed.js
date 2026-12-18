import 'dotenv/config';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { User, Subject } from './models/index.js';
import { degreePrograms } from './data/degreePrograms.js';

await mongoose.connect(process.env.MONGO_URI);

const email = process.env.ADMIN_EMAIL.toLowerCase();
if (!(await User.findOne({ email }))) {
  await User.create({ email, password: await bcrypt.hash(process.env.ADMIN_PASSWORD, 10), role: 'admin', registrationStatus: 'approved' });
  console.log('Admin created:', email);
} else console.log('Admin already exists');

for (const p of degreePrograms) {
  const program = p.program;
  if (!(await Subject.countDocuments({ program }))) {
    for (const s of p.schemeOfStudies) {
      await Subject.insertMany(s.courses.map((name, i) => ({
        program, semester: s.semester, name, code: `${p.id.toUpperCase()}-${s.semester}0${i + 1}`, creditHours: 3,
      })));
    }
    console.log('Seeded:', program);
  }
}
await mongoose.disconnect();
