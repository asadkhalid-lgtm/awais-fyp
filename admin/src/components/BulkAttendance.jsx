import { useEffect, useState } from 'react';
import { api } from '../api.js';

const cls = 'px-3 py-2 border border-gray-300 rounded-md bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#B07A2E]';

export default function BulkAttendance({ onSaved }) {
  const [students, setStudents] = useState([]);
  const [sid, setSid] = useState('');
  const [sem, setSem] = useState('');
  const [subjects, setSubjects] = useState([]);
  const [rec, setRec] = useState({});
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');
  const student = students.find((s) => s._id === sid);
  const program = student?.studentDetail?.programSelection;

  useEffect(() => { api('/admin/students').then((s) => setStudents(s.filter((x) => x.registrationStatus === 'approved'))).catch((e) => setError(e.message)); }, []);
  useEffect(() => { setSem(student ? String(student.semester) : ''); }, [sid]);
  useEffect(() => {
    setMsg(''); setError(''); setRec({}); setSubjects([]);
    if (!student || !program || !sem) return;
    Promise.all([
      api(`/admin/subjects?program=${encodeURIComponent(program)}&semester=${sem}`),
      api(`/admin/attendance?student=${student._id}`),
    ]).then(([subs, old]) => {
      setSubjects(subs);
      const m = {};
      old.forEach((a) => { m[a.subject?._id ?? a.subject] = { totalClasses: a.totalClasses, attended: a.attended }; });
      setRec(m);
    }).catch((e) => setError(e.message));
  }, [sid, sem]);

  const set = (id, k, v) => setRec({ ...rec, [id]: { ...rec[id], [k]: v } });
  const pct = (id) => { const t = Number(rec[id]?.totalClasses || 0), a = Number(rec[id]?.attended || 0); return t ? Math.round((a / t) * 100) : null; };
  const sameTotal = () => { const t = prompt('Total classes held for all subjects shown below:'); if (t !== null && t.trim() !== '' && Number(t) >= 0) setRec(Object.fromEntries(subjects.map((s) => [s._id, { ...rec[s._id], totalClasses: t.trim() }]))); };
  const save = async () => {
    setMsg(''); setError('');
    const entries = subjects.map((s) => ({ subject: s._id, totalClasses: rec[s._id]?.totalClasses ?? '', attended: rec[s._id]?.attended ?? '' }));
    try {
      const r = await api('/admin/attendance/bulk', { method: 'POST', body: { student: sid, entries } });
      setMsg(r.message); onSaved?.();
    } catch (e) { setError(e.message); }
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-5 mb-8">
      <h2 className="text-lg font-semibold text-gray-900">Upload Attendance (all subjects at once)</h2>
      <p className="text-sm text-gray-500 mb-4">Select a student to see all subjects of his or her program and semester, enter total and attended classes and save once.</p>
      <div className="flex flex-wrap gap-3 mb-4">
        <select className={cls + ' min-w-[260px]'} value={sid} onChange={(e) => setSid(e.target.value)}>
          <option value="">Select student…</option>
          {students.map((s) => <option key={s._id} value={s._id}>{s.studentDetail?.fullName || s.email} — {s.studentDetail?.programSelection}</option>)}
        </select>
        {student && <select className={cls} value={sem} onChange={(e) => setSem(e.target.value)}>{[1, 2, 3, 4, 5, 6, 7, 8].map((n) => <option key={n} value={n}>Semester {n}</option>)}</select>}
      </div>
      {error && <p className="bg-red-100 text-red-700 px-4 py-2 rounded mb-3 text-sm">{error}</p>}
      {msg && <p className="bg-[#E8F5EE] text-[#17603B] px-4 py-2 rounded mb-3 text-sm">{msg}</p>}
      {student && !subjects.length && !error && <p className="text-sm text-gray-500">No subjects found for {program}, semester {sem}. Add subjects first.</p>}
      {subjects.length > 0 && (
        <>
          <div className="overflow-x-auto border border-gray-200 rounded-lg">
            <table className="min-w-[560px] w-full text-sm">
              <thead className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wide"><tr><th className="py-3 px-4 text-left font-medium">Subject</th><th className="py-3 px-2 text-left font-medium">Total Classes</th><th className="py-3 px-2 text-left font-medium">Attended</th><th className="py-3 px-4 text-left font-medium">%</th></tr></thead>
              <tbody>{subjects.map((s) => { const p = pct(s._id); const over = Number(rec[s._id]?.attended || 0) > Number(rec[s._id]?.totalClasses || 0); return (
                <tr key={s._id} className="border-t border-gray-100">
                  <td className="py-2 px-4"><div className="font-medium">{s.name}</div><div className="text-xs text-gray-500">{s.code}</div></td>
                  <td className="py-2 px-2"><input type="number" min="0" className={cls + ' w-28'} value={rec[s._id]?.totalClasses ?? ''} onChange={(e) => set(s._id, 'totalClasses', e.target.value)} /></td>
                  <td className="py-2 px-2"><input type="number" min="0" className={cls + ' w-28'} value={rec[s._id]?.attended ?? ''} onChange={(e) => set(s._id, 'attended', e.target.value)} /></td>
                  <td className={`py-2 px-4 font-semibold ${over || (p !== null && p < 75) ? 'text-red-600' : 'text-[#1F7A4D]'}`}>{over ? 'Check' : p === null ? '—' : `${p}%`}</td>
                </tr>); })}</tbody>
            </table>
          </div>
          <div className="flex justify-end gap-2 mt-4">
            <button onClick={sameTotal} className="px-4 py-2 border border-gray-300 text-gray-700 hover:bg-gray-50 text-sm font-medium rounded-md">Same total for all</button>
            <button onClick={save} className="px-5 py-2 bg-[#1F7A4D] hover:bg-[#17603B] text-white text-sm font-medium rounded-md">Save All Attendance</button>
          </div>
        </>
      )}
    </div>
  );
}
