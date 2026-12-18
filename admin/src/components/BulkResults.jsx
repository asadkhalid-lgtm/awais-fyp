import { useEffect, useState } from 'react';
import { api } from '../api.js';

const cls = 'px-3 py-2 border border-gray-300 rounded-md bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#B07A2E]';
const KEYS = [['midterm', 'Midterm'], ['sessional', 'Sessional'], ['final', 'Final']];

export default function BulkResults({ onSaved }) {
  const [students, setStudents] = useState([]);
  const [sid, setSid] = useState('');
  const [sem, setSem] = useState('');
  const [subjects, setSubjects] = useState([]);
  const [marks, setMarks] = useState({});
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');
  const student = students.find((s) => s._id === sid);
  const program = student?.studentDetail?.programSelection;

  useEffect(() => { api('/admin/students').then((s) => setStudents(s.filter((x) => x.registrationStatus === 'approved'))).catch((e) => setError(e.message)); }, []);
  useEffect(() => { setSem(student ? String(student.semester) : ''); }, [sid]);
  useEffect(() => {
    setMsg(''); setError(''); setMarks({}); setSubjects([]);
    if (!student || !program || !sem) return;
    Promise.all([
      api(`/admin/subjects?program=${encodeURIComponent(program)}&semester=${sem}`),
      api(`/admin/results?student=${student._id}`),
    ]).then(([subs, res]) => {
      setSubjects(subs);
      const m = {};
      res.forEach((r) => { m[r.subject?._id ?? r.subject] = { midterm: r.midterm, sessional: r.sessional, final: r.final }; });
      setMarks(m);
    }).catch((e) => setError(e.message));
  }, [sid, sem]);

  const set = (id, k, v) => setMarks({ ...marks, [id]: { ...marks[id], [k]: v } });
  const total = (id) => KEYS.reduce((s, [k]) => s + Number(marks[id]?.[k] || 0), 0);
  const save = async () => {
    setMsg(''); setError('');
    const entries = subjects.map((s) => ({ subject: s._id, midterm: marks[s._id]?.midterm ?? '', sessional: marks[s._id]?.sessional ?? '', final: marks[s._id]?.final ?? '' }));
    try {
      const r = await api('/admin/results/bulk', { method: 'POST', body: { student: sid, entries } });
      setMsg(r.message); onSaved?.();
    } catch (e) { setError(e.message); }
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-5 mb-8">
      <h2 className="text-lg font-semibold text-gray-900">Upload Results (all subjects at once)</h2>
      <p className="text-sm text-gray-500 mb-4">Select a student to see all subjects of his or her program and semester, enter the marks and save once.</p>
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
            <table className="min-w-[640px] w-full text-sm">
              <thead className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wide"><tr><th className="py-3 px-4 text-left font-medium">Subject</th>{KEYS.map(([, l]) => <th key={l} className="py-3 px-2 text-left font-medium">{l}</th>)}<th className="py-3 px-4 text-left font-medium">Total</th></tr></thead>
              <tbody>{subjects.map((s) => (
                <tr key={s._id} className="border-t border-gray-100">
                  <td className="py-2 px-4"><div className="font-medium">{s.name}</div><div className="text-xs text-gray-500">{s.code}</div></td>
                  {KEYS.map(([k]) => <td key={k} className="py-2 px-2"><input type="number" min="0" max="100" className={cls + ' w-24'} value={marks[s._id]?.[k] ?? ''} onChange={(e) => set(s._id, k, e.target.value)} /></td>)}
                  <td className={`py-2 px-4 font-semibold ${total(s._id) > 100 ? 'text-red-600' : ''}`}>{total(s._id)}</td>
                </tr>))}</tbody>
            </table>
          </div>
          <div className="flex justify-end mt-4"><button onClick={save} className="px-5 py-2 bg-[#1F7A4D] hover:bg-[#17603B] text-white text-sm font-medium rounded-md">Save All Results</button></div>
        </>
      )}
    </div>
  );
}
