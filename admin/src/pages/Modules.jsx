import { useState } from 'react';
import Crud, { PROGRAMS, SEMESTERS } from '../components/Crud.jsx';
import BulkResults from '../components/BulkResults.jsx';
import BulkTeachers from '../components/BulkTeachers.jsx';
import BulkAttendance from '../components/BulkAttendance.jsx';
import { COLORS } from '../components/Charts.jsx';

const hrs = (r) => { const [a, b] = r.startTime.split(':').map(Number), [c, d] = r.endTime.split(':').map(Number); return (c * 60 + d - a * 60 - b) / 60; };
const pctOf = (r) => (r.totalClasses ? (r.attended / r.totalClasses) * 100 : 0);
const tot = (r) => r.midterm + r.sessional + r.final;
const avg = (a) => (a.length ? Math.round(a.reduce((s, n) => s + n, 0) / a.length) : 0);

const program = { key: 'program', label: 'Program', type: 'select', options: PROGRAMS };
const semester = { key: 'semester', label: 'Semester', type: 'select', options: SEMESTERS };
const stu = { key: 'student', label: 'Student', type: 'student' };
const sub = { key: 'subject', label: 'Subject', type: 'subject' };
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export const Subjects = () => {
  const [n, setN] = useState(0);
  return (<>
  <BulkTeachers onSaved={() => setN(n + 1)} />
  <Crud key={n} title="Subjects" summary={(r) => [['Subjects', r.length], ['Programs', new Set(r.map((x) => x.program)).size, null, COLORS.purple], ['Total Credit Hours', r.reduce((s, x) => s + (x.creditHours || 0), 0), null, COLORS.gold], ['Teacher Assigned', `${r.filter((x) => x.teacher).length} / ${r.length}`, null, COLORS.dark]]} endpoint="subjects" filters={['program', 'semester']}
    fields={[program, semester, { key: 'code', label: 'Code', required: false }, { key: 'name', label: 'Subject Name' }, { key: 'creditHours', label: 'Credit Hours', type: 'number' }, { key: 'teacher', label: 'Teacher', required: false }]}
    columns={[{ label: 'Code', render: (r) => r.code }, { label: 'Subject', render: (r) => <b>{r.name}</b> }, { label: 'Program', render: (r) => r.program }, { label: 'Sem', render: (r) => r.semester }, { label: 'Credits', render: (r) => r.creditHours }, { label: 'Teacher', render: (r) => r.teacher || '—' }]} />
  </>);
};

export const Timetable = () => (
  <Crud title="Timetable" summary={(r) => [['Classes / Week', r.length], ['Hours / Week', `${r.reduce((s, x) => s + hrs(x), 0)}h`, null, COLORS.purple], ['Subjects Scheduled', new Set(r.map((x) => x.subject)).size, null, COLORS.gold], ['Rooms Used', new Set(r.map((x) => x.room).filter(Boolean)).size, null, COLORS.dark]]} endpoint="timetable" filters={['program', 'semester']}
    fields={[program, semester, { key: 'day', label: 'Day', type: 'select', options: DAYS }, { key: 'startTime', label: 'Start Time', type: 'time' }, { key: 'endTime', label: 'End Time', type: 'time' }, { key: 'subject', label: 'Subject', type: 'subjectName' }, { key: 'teacher', label: 'Teacher', required: false }, { key: 'room', label: 'Room', required: false }]}
    columns={[{ label: 'Program', render: (r) => r.program }, { label: 'Sem', render: (r) => r.semester }, { label: 'Day', render: (r) => r.day }, { label: 'Time', render: (r) => `${r.startTime} - ${r.endTime}` }, { label: 'Subject', render: (r) => <b>{r.subject}</b> }, { label: 'Room', render: (r) => r.room || '—' }]} />
);

export const Notices = () => (
  <Crud title="Notices" summary={(r) => [['Total Notices', r.length], ['For All Programs', r.filter((x) => x.program === 'All').length, null, COLORS.purple], ['For All Semesters', r.filter((x) => !x.semester).length, null, COLORS.gold], ['This Month', r.filter((x) => new Date(x.createdAt).getMonth() === new Date().getMonth() && new Date(x.createdAt).getFullYear() === new Date().getFullYear()).length, null, COLORS.dark]]} endpoint="notices" defaults={{ program: 'All', semester: 0 }}
    fields={[{ key: 'title', label: 'Title' }, { key: 'body', label: 'Message', type: 'textarea' }, { key: 'program', label: 'Program', type: 'select', options: ['All', ...PROGRAMS] }, { key: 'semester', label: 'Semester (0 = all)', type: 'select', options: [[0, 'All semesters'], ...SEMESTERS.map((n) => [n, `Semester ${n}`])] }]}
    columns={[{ label: 'Title', render: (r) => <b>{r.title}</b> }, { label: 'For', render: (r) => `${r.program} / ${r.semester ? `Sem ${r.semester}` : 'All sems'}` }, { label: 'Date', render: (r) => new Date(r.createdAt).toLocaleDateString() }]} />
);

export const Attendance = () => {
  const [n, setN] = useState(0);
  return (<>
  <BulkAttendance onSaved={() => setN(n + 1)} />
  <Crud key={n} canAdd={false} title="Attendance" summary={(r) => [['Records', r.length], ['Average Attendance', `${avg(r.map(pctOf))}%`, null, COLORS.purple], ['Below 75%', r.filter((x) => x.totalClasses && pctOf(x) < 75).length, 'short attendance', COLORS.red], ['Full Attendance', r.filter((x) => x.totalClasses && x.attended === x.totalClasses).length, null, COLORS.gold]]} endpoint="attendance" filters={['student']}
    fields={[stu, sub, { key: 'totalClasses', label: 'Total Classes', type: 'number' }, { key: 'attended', label: 'Classes Attended', type: 'number' }]}
    columns={[{ label: 'Student', render: (r) => r.student?.email }, { label: 'Subject', render: (r) => r.subject?.name }, { label: 'Total', render: (r) => r.totalClasses }, { label: 'Attended', render: (r) => r.attended },
      { label: '%', render: (r) => (r.totalClasses ? Math.round((r.attended / r.totalClasses) * 100) : 0) + '%' }]} />
  </>);
};

export const Results = () => {
  const [n, setN] = useState(0);
  return (<>
  <BulkResults onSaved={() => setN(n + 1)} />
  <Crud key={n} title="Results" summary={(r) => [['Records', r.length], ['Average Total', `${avg(r.map(tot))} / 100`, null, COLORS.purple], ['Pass Rate (50+)', `${r.length ? Math.round((r.filter((x) => tot(x) >= 50).length / r.length) * 100) : 0}%`, null, COLORS.gold], ['Highest Total', r.length ? Math.max(...r.map(tot)) : 0, null, COLORS.dark]]} endpoint="results" canAdd={false} filters={['student']}
    fields={[stu, sub, { key: 'midterm', label: 'Midterm Marks', type: 'number' }, { key: 'sessional', label: 'Sessional Marks', type: 'number' }, { key: 'final', label: 'Final Marks', type: 'number' }]}
    columns={[{ label: 'Student', render: (r) => r.student?.email }, { label: 'Subject', render: (r) => r.subject?.name }, { label: 'Mid', render: (r) => r.midterm }, { label: 'Sessional', render: (r) => r.sessional }, { label: 'Final', render: (r) => r.final }, { label: 'Total', render: (r) => <b>{r.midterm + r.sessional + r.final}</b> }]} />
  </>);
};

export const Fees = () => (
  <Crud title="Fees" summary={(r) => [['Total Billed', `PKR ${r.reduce((s, x) => s + x.amount, 0).toLocaleString()}`], ['Collected', `PKR ${r.filter((x) => x.status === 'paid').reduce((s, x) => s + x.amount, 0).toLocaleString()}`, `${r.filter((x) => x.status === 'paid').length} paid`, COLORS.purple], ['Outstanding', `PKR ${r.filter((x) => x.status !== 'paid').reduce((s, x) => s + x.amount, 0).toLocaleString()}`, `${r.filter((x) => x.status !== 'paid').length} unpaid`, COLORS.red], ['Collection Rate', `${r.length ? Math.round((r.filter((x) => x.status === 'paid').length / r.length) * 100) : 0}%`, null, COLORS.gold]]} endpoint="fees" filters={['student']} defaults={{ status: 'unpaid' }}
    fields={[stu, { key: 'title', label: 'Description (e.g. Semester 1 Tuition)' }, { key: 'amount', label: 'Amount (PKR)', type: 'number' }, { key: 'dueDate', label: 'Due Date', type: 'date', required: false }, { key: 'status', label: 'Status', type: 'select', options: ['unpaid', 'paid'] }]}
    columns={[{ label: 'Student', render: (r) => r.student?.email }, { label: 'Description', render: (r) => r.title }, { label: 'Amount', render: (r) => r.amount.toLocaleString() }, { label: 'Due', render: (r) => (r.dueDate ? new Date(r.dueDate).toLocaleDateString() : '—') },
      { label: 'Status', render: (r) => <span className={`px-2 py-1 rounded-full text-xs font-semibold ${r.status === 'paid' ? 'bg-[#E8F5EE] text-[#17603B]' : 'bg-red-100 text-red-700'}`}>{r.status}</span> }]} />
);
