import { useEffect, useState } from 'react';
import { api } from '../api.js';
import { StatGrid, Panel, HBar, VBar, COLORS } from '../components/Charts.jsx';

const FILTERS = ['all', 'pending', 'approved', 'incomplete'];
export default function Students() {
  const [users, setUsers] = useState([]);
  const [filter, setFilter] = useState('all');
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');
  const [sem, setSem] = useState({}); // chosen semester per student
  const load = () => api('/admin/students').then(setUsers).catch((e) => setError(e.message));
  useEffect(() => { load(); }, []);

  const act = async (fn) => { setMsg(''); setError(''); try { setMsg(await fn()); load(); } catch (e) { setError(e.message); } };
  const setStatus = (u, newStatus) => act(async () => {
    await api(`/admin/students/${u._id}/status`, { method: 'PATCH', body: { newStatus, semester: sem[u._id] || u.semester } });
    return `${u.email}: ${newStatus}`;
  });
  const saveSem = (u) => act(async () => { await api(`/admin/students/${u._id}/semester`, { method: 'PATCH', body: { semester: sem[u._id] } }); return `${u.email}: semester ${sem[u._id]}`; });
  const remove = (u) => confirm(`Delete ${u.email}? This also removes attendance, results and fees.`) &&
    act(async () => { await api(`/admin/students/${u._id}`, { method: 'DELETE' }); return 'Student deleted.'; });

  const list = users.filter((u) => filter === 'all' || u.registrationStatus === filter);
  const badge = { pending: 'bg-[#FBF3E3] text-[#9A6A1F]', approved: 'bg-[#E8F5EE] text-[#17603B]', incomplete: 'bg-gray-200 text-gray-700' };
  return (
    <div>
      <h1 className="text-xl font-semibold text-gray-900 mb-5">Students</h1>
      <StatGrid items={[['Total', users.length], ['Pending', users.filter((u) => u.registrationStatus === 'pending').length, null, COLORS.gold], ['Approved', users.filter((u) => u.registrationStatus === 'approved').length, null, COLORS.purple], ['Incomplete', users.filter((u) => u.registrationStatus === 'incomplete').length, null, COLORS.dark]]} />
      <div className="grid lg:grid-cols-2 gap-4 mb-6">
        <Panel title="Students by Program"><HBar data={Object.entries(users.reduce((m, u) => { const p = u.studentDetail?.programSelection; if (p) m[p] = (m[p] || 0) + 1; return m; }, {})).map(([label, value]) => ({ label, value })).sort((a, b) => b.value - a.value).slice(0, 6)} /></Panel>
        <Panel title="Approved Students by Semester"><VBar height={110} data={[1, 2, 3, 4, 5, 6, 7, 8].map((n) => ({ label: `S${n}`, value: users.filter((u) => u.registrationStatus === 'approved' && u.semester === n).length }))} /></Panel>
      </div>
      <div className="flex gap-2 mb-4 flex-wrap">{FILTERS.map((f) => (
        <button key={f} onClick={() => setFilter(f)} className={`px-3.5 py-1.5 rounded-md text-sm font-medium capitalize ${filter === f ? 'bg-[#2E0F33] text-white' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'}`}>{f}</button>))}</div>
      {msg && <p className="bg-[#E8F5EE] text-[#17603B] px-4 py-2 rounded mb-3">{msg}</p>}
      {error && <p className="bg-red-100 text-red-700 px-4 py-2 rounded mb-3">{error}</p>}
      <div className="overflow-x-auto bg-white rounded-lg border border-gray-200">
        <table className="min-w-[900px] w-full text-sm">
          <thead className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wide border-b border-gray-200"><tr>{['Student', 'Program', 'Marks (M / I / H)', 'Status', 'Semester', 'Actions'].map((h) => <th key={h} className="py-3 px-4 text-left font-medium">{h}</th>)}</tr></thead>
          <tbody>
            {list.length === 0 && <tr><td colSpan="6" className="py-6 text-center text-gray-500">No students found.</td></tr>}
            {list.map((u) => { const d = u.studentDetail; return (
              <tr key={u._id} className="border-b border-gray-100 last:border-0 hover:bg-gray-50 align-top">
                <td className="py-3 px-4"><div className="font-medium">{d?.fullName || '—'}</div><div className="text-xs text-gray-500">{u.email}</div>
                  {d && <div className="text-xs text-gray-500">{d.fatherName} · {d.phone}</div>}</td>
                <td className="py-3 px-4">{d?.programSelection || '—'}</td>
                <td className="py-3 px-4">{d ? `${d.matricMarks} / ${d.intermediateMarks} / ${d.highSchoolMarks}` : '—'}</td>
                <td className="py-3 px-4"><span className={`px-2 py-1 rounded-full text-xs font-semibold capitalize ${badge[u.registrationStatus]}`}>{u.registrationStatus}</span></td>
                <td className="py-3 px-4"><div className="flex gap-1">
                  <select value={sem[u._id] ?? u.semester} onChange={(e) => setSem({ ...sem, [u._id]: +e.target.value })} className="border rounded px-2 py-1">
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => <option key={n} value={n}>{n}</option>)}</select>
                  {sem[u._id] && sem[u._id] !== u.semester && <button onClick={() => saveSem(u)} className="px-2 py-1 bg-[#1F7A4D] hover:bg-[#17603B] text-white rounded text-xs">Save</button>}</div></td>
                <td className="py-3 px-4 whitespace-nowrap">
                  {u.registrationStatus === 'pending' && <button onClick={() => setStatus(u, 'approved')} className="bg-[#1F7A4D] hover:bg-[#17603B] text-white font-medium py-1.5 px-3 rounded-md text-xs mr-1">Approve</button>}
                  {u.registrationStatus !== 'incomplete' && <button onClick={() => setStatus(u, 'incomplete')} className="border border-gray-300 text-gray-700 hover:bg-gray-50 font-medium py-1.5 px-3 rounded-md text-xs mr-1">Mark Incomplete</button>}
                  <button onClick={() => remove(u)} className="border border-red-200 text-red-600 hover:bg-red-50 font-medium py-1.5 px-3 rounded-md text-xs">Delete</button></td>
              </tr>); })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
