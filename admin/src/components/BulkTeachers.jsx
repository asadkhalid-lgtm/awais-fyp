import { useEffect, useState } from 'react';
import { api } from '../api.js';
import { PROGRAMS } from '../programs.js';

const cls = 'px-3 py-2 border border-gray-300 rounded-md bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#B07A2E]';

export default function BulkTeachers({ onSaved }) {
  const [program, setProgram] = useState('');
  const [sem, setSem] = useState('');
  const [subjects, setSubjects] = useState([]);
  const [names, setNames] = useState([]);
  const [teachers, setTeachers] = useState({});
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');

  const load = () => {
    setMsg(''); setError(''); setSubjects([]);
    api('/admin/subjects').then((all) => {
      setNames([...new Set(all.map((s) => s.teacher).filter(Boolean))].sort());
      if (!program || !sem) return;
      const list = all.filter((s) => s.program === program && s.semester === Number(sem)).sort((a, b) => (a.code || '').localeCompare(b.code || '') || a.name.localeCompare(b.name));
      setSubjects(list); setTeachers(Object.fromEntries(list.map((s) => [s._id, s.teacher || ''])));
    }).catch((e) => setError(e.message));
  };
  useEffect(load, [program, sem]);

  const save = async () => {
    setMsg(''); setError('');
    try {
      const r = await api('/admin/subjects/teachers', { method: 'POST', body: { entries: subjects.map((s) => ({ subject: s._id, teacher: teachers[s._id] || '' })) } });
      setMsg(r.message); onSaved?.();
    } catch (e) { setError(e.message); }
  };
  const fillAll = () => { const t = prompt('Teacher name for all subjects shown below (leave empty to cancel):'); if (t?.trim()) setTeachers(Object.fromEntries(subjects.map((s) => [s._id, t.trim()]))); };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-5 mb-8">
      <h2 className="text-lg font-semibold text-gray-900">Assign Teachers (all subjects at once)</h2>
      <p className="text-sm text-gray-500 mb-4">Select a program and semester, type the teacher against each subject and save once. The timetable of that semester is updated too.</p>
      <div className="flex flex-wrap gap-3 mb-4">
        <select className={cls + ' min-w-[260px]'} value={program} onChange={(e) => setProgram(e.target.value)}><option value="">Select program…</option>{PROGRAMS.map((p) => <option key={p}>{p}</option>)}</select>
        <select className={cls} value={sem} onChange={(e) => setSem(e.target.value)}><option value="">Select semester…</option>{[1, 2, 3, 4, 5, 6, 7, 8].map((n) => <option key={n} value={n}>Semester {n}</option>)}</select>
      </div>
      {error && <p className="bg-red-100 text-red-700 px-4 py-2 rounded mb-3 text-sm">{error}</p>}
      {msg && <p className="bg-[#E8F5EE] text-[#17603B] px-4 py-2 rounded mb-3 text-sm">{msg}</p>}
      {program && sem && !subjects.length && !error && <p className="text-sm text-gray-500">No subjects found for {program}, semester {sem}.</p>}
      {subjects.length > 0 && (
        <>
          <datalist id="teacher-names">{names.map((n) => <option key={n} value={n} />)}</datalist>
          <div className="overflow-x-auto border border-gray-200 rounded-lg">
            <table className="min-w-[520px] w-full text-sm">
              <thead className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wide"><tr><th className="py-3 px-4 text-left font-medium">Code</th><th className="py-3 px-4 text-left font-medium">Subject</th><th className="py-3 px-4 text-left font-medium">Teacher</th></tr></thead>
              <tbody>{subjects.map((s) => (
                <tr key={s._id} className="border-t border-gray-100">
                  <td className="py-2 px-4 text-gray-600">{s.code}</td><td className="py-2 px-4 font-medium">{s.name}</td>
                  <td className="py-2 px-4"><input list="teacher-names" className={cls + ' w-full min-w-[200px]'} placeholder="Teacher name" value={teachers[s._id] ?? ''} onChange={(e) => setTeachers({ ...teachers, [s._id]: e.target.value })} /></td>
                </tr>))}</tbody>
            </table>
          </div>
          <div className="flex justify-end gap-2 mt-4">
            <button onClick={fillAll} className="px-4 py-2 border border-gray-300 text-gray-700 hover:bg-gray-50 text-sm font-medium rounded-md">Same teacher for all</button>
            <button onClick={save} className="px-5 py-2 bg-[#1F7A4D] hover:bg-[#17603B] text-white text-sm font-medium rounded-md">Save All Teachers</button>
          </div>
        </>
      )}
    </div>
  );
}
