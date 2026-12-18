import { programNames } from '../data/degreePrograms.js';
import mongoose from 'mongoose';
const { Schema, model } = mongoose;
const opts = { timestamps: true };

export const PROGRAMS = [...programNames, 'Arts and Humanities'];

export const User = model('User', new Schema({
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['student', 'admin'], default: 'student' },
  registrationStatus: { type: String, enum: ['incomplete', 'pending', 'approved'], default: 'incomplete' },
  semester: { type: Number, min: 1, max: 8, default: 1 },
}, opts));

export const StudentDetail = model('StudentDetail', new Schema({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  fullName: String, fatherName: String, phone: String, address: String,
  matricMarks: Number, intermediateMarks: Number, highSchoolMarks: Number,
  programSelection: { type: String, enum: PROGRAMS },
  rollNo: String,
}, opts));

export const Subject = model('Subject', new Schema({
  program: { type: String, required: true }, semester: { type: Number, required: true },
  code: String, name: { type: String, required: true }, creditHours: { type: Number, default: 3 }, teacher: String,
}, opts));

export const Timetable = model('Timetable', new Schema({
  program: { type: String, required: true }, semester: { type: Number, required: true },
  day: { type: String, enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], required: true },
  startTime: { type: String, required: true }, endTime: { type: String, required: true },
  subject: { type: String, required: true }, teacher: String, room: String,
}, opts));

export const Notice = model('Notice', new Schema({
  title: { type: String, required: true }, body: { type: String, required: true },
  program: { type: String, default: 'All' }, semester: { type: Number, default: 0 },
}, opts));

export const Attendance = model('Attendance', new Schema({
  student: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  subject: { type: Schema.Types.ObjectId, ref: 'Subject', required: true },
  totalClasses: { type: Number, default: 0 }, attended: { type: Number, default: 0 },
}, opts));

export const Result = model('Result', new Schema({
  student: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  subject: { type: Schema.Types.ObjectId, ref: 'Subject', required: true },
  midterm: { type: Number, default: 0 }, sessional: { type: Number, default: 0 }, final: { type: Number, default: 0 },
}, opts));

export const Fee = model('Fee', new Schema({
  student: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true }, amount: { type: Number, required: true },
  dueDate: Date, status: { type: String, enum: ['unpaid', 'paid'], default: 'unpaid' },
}, opts));

export const Notification = model('Notification', new Schema({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  type: { type: String, enum: ['signup', 'signin', 'registration', 'status', 'fee', 'result', 'attendance', 'notice', 'timetable'], required: true },
  title: { type: String, required: true }, message: { type: String, default: '' },
  link: { type: String, default: '' }, read: { type: Boolean, default: false },
}, opts));
