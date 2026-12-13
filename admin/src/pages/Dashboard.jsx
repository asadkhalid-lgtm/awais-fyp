import { useEffect, useState } from 'react';
import { api } from '../api.js';
import { StatGrid, Panel, HBar, VBar, Donut, COLORS } from '../components/Charts.jsx';

const toList = (obj, color) => Object.entries(obj || {}).map(([label, value]) => ({ label, value, color })).sort((a, b) => b.value - a.value);

export default function Dashboard() {
  const [s, setS] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => { api('/admin/stats').then(setS).catch((e) => setError(e.message)); }, []);
  if (error) return <p className="text-red-600">{error}</p>;
  if (!s) return <p className="text-gray-500">Loading statistics...</p>;
  const g = s.results.grades;
  const gradeColors = { A: COLORS.purple, B: COLORS.dark, C: COLORS.gold, D: '#B07A2E', F: COLORS.red };
  return (
    <div>
      <h1 className="text-3xl font-bold text-[#800000] mb-6">Dashboard</h1>
      <StatGrid items={[
        ['Total Students', s.students], ['Pending Approval', s.pending, 'waiting for admin', COLORS.gold], ['Approved', s.approved, null, COLORS.purple], ['Incomplete', s.incomplete, 'form not submitted', COLORS.dark],
        ['Subjects', s.subjects], ['Timetable Entries', s.timetable, null, COLORS.purple], ['Notices', s.notices, null, COLORS.gold],
        ['Avg Attendance', `${s.attendance.avg}%`, `${s.attendance.studentsBelow75} student(s) below 75%`, s.attendance.avg < 75 ? COLORS.red : COLORS.dark],
      ]} />
      <div className="grid lg:grid-cols-2 gap-4">
        <Panel title="Registration Status"><Donut data={[{ label: 'Approved', value: s.approved, color: COLORS.purple }, { label: 'Pending', value: s.pending, color: COLORS.gold }, { label: 'Incomplete', value: s.incomplete, color: COLORS.gray }]} /></Panel>
        <Panel title="New Registrations (last 6 months)"><VBar data={s.monthly} color={COLORS.maroon} /></Panel>
        <Panel title="Students by Program"><HBar data={toList(s.byProgram).slice(0, 10)} /></Panel>
        <Panel title="Approved Students by Semester"><VBar data={[1, 2, 3, 4, 5, 6, 7, 8].map((n) => ({ label: `Sem ${n}`, value: s.bySemester[n] || 0 }))} /></Panel>
        <Panel title="Subjects per Program (top 10)"><HBar data={toList(s.subjectsByProgram).slice(0, 10)} /></Panel>
        <Panel title="Fee Collection (PKR)"><Donut format={(n) => n.toLocaleString()} center={s.fees.paid + s.fees.unpaid ? `${Math.round((s.fees.paid / (s.fees.paid + s.fees.unpaid)) * 100)}%` : '0%'}
          data={[{ label: `Paid (${s.fees.paidCount})`, value: s.fees.paid, color: COLORS.purple }, { label: `Unpaid (${s.fees.unpaidCount})`, value: s.fees.unpaid, color: COLORS.maroon }]} /></Panel>
        <Panel title={`Result Grades (avg ${s.results.avg}/100 · pass rate ${s.results.passRate}%)`}>
          <VBar data={Object.keys(g).map((k) => ({ label: k, value: g[k], color: gradeColors[k] }))} /></Panel>
        <Panel title="Attendance"><HBar max={100} unit="%" data={[{ label: 'Overall attendance', value: s.attendance.avg, color: s.attendance.avg < 75 ? COLORS.red : COLORS.purple }, { label: 'Required minimum', value: 75, color: COLORS.gold }]} /></Panel>
      </div>
    </div>
  );
}
