import { useEffect, useState } from 'react';
import { api } from '../api.js';
import { PROGRAMS } from '../programs.js';
import { StatGrid } from './Charts.jsx';

export { PROGRAMS };
export const SEMESTERS = [1, 2, 3, 4, 5, 6, 7, 8];

/**
 * Generic add/edit/delete screen.
 * fields: { key, label, type: text|number|date|textarea|select|student|subject, options?, required? }
 * columns: { label, render(row) }
 * filters: keys of select-type fields used to filter the list (query string)
 */
export default function Crud({ title, endpoint, fields, columns, filters = [], defaults = {}, summary }) {
  const [rows, setRows] = useState([]);
  const [students, setStudents] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [filter, setFilter] = useState({});
  const [form, setForm] = useState(null); // null = closed
  const [error, setError] = useState('');
  const needStudents = fields.some((f) => f.type === 'student');
  const needSubjects = fields.some((f) => f.type === 'subject');

  const qs = new URLSearchParams(Object.entries(filter).filter(([, v]) => v)).toString();
  const load = () => api(`/admin/${endpoint}${qs ? `?${qs}` : ''}`).then(setRows).catch((e) => setError(e.message));
  useEffect(() => { load(); }, [qs]); // eslint-disable-line
  useEffect(() => {
    if (needStudents) api('/admin/students').then((s) => setStudents(s.filter((x) => x.registrationStatus === 'approved')));
    if (needSubjects) api('/admin/subjects').then(setSubjects);
  }, []); // eslint-disable-line

  const optionsFor = (f) => f.type === 'student' ? students.map((s) => [s._id, `${s.studentDetail?.fullName || s.email} (Sem ${s.semester})`])
    : f.type === 'subject' ? subjects.map((s) => [s._id, `${s.name} — ${s.program} S${s.semester}`])
    : f.options.map((o) => (Array.isArray(o) ? o : [o, o]));

  const save = async (e) => {
    e.preventDefault(); setError('');
    const body = { ...form }; delete body._id; delete body.__v; delete body.createdAt; delete body.updatedAt;
    for (const f of fields) {
      if (['student', 'subject'].includes(f.type) && body[f.key]?._id) body[f.key] = body[f.key]._id;
      if (f.type === 'number' && body[f.key] !== '') body[f.key] = Number(body[f.key]);
    }
    try {
      await api(`/admin/${endpoint}${form._id ? `/${form._id}` : ''}`, { method: form._id ? 'PUT' : 'POST', body });
      setForm(null); load();
    } catch (err) { setError(err.message); }
  };
  const remove = async (r) => { if (!confirm('Delete this record?')) return; await api(`/admin/${endpoint}/${r._id}`, { method: 'DELETE' }); load(); };
  const edit = (r) => setForm({ ...r, ...Object.fromEntries(fields.filter((f) => f.type === 'date' && r[f.key]).map((f) => [f.key, String(r[f.key]).slice(0, 10)])) });

  const cls = 'w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B07A2E]';
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <h1 className="text-3xl font-bold text-[#6F2870]">{title}</h1>
        <button onClick={() => setForm({ ...defaults })} className="px-5 py-2 bg-[#1F7A4D] hover:bg-[#17603B] text-white font-semibold rounded-lg">+ Add New</button>
      </div>
      {filters.length > 0 && (
        <div className="flex flex-wrap gap-3 mb-4">{filters.map((k) => { const f = fields.find((x) => x.key === k); return (
          <select key={k} className="border rounded-lg px-3 py-2 bg-white" value={filter[k] || ''} onChange={(e) => setFilter({ ...filter, [k]: e.target.value })}>
            <option value="">All {f.label}s</option>{optionsFor(f).map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>); })}</div>)}
      {error && <p className="bg-red-100 text-red-700 px-4 py-2 rounded mb-3">{error}</p>}
      {summary && <StatGrid items={summary(rows)} />}

      <div className="overflow-x-auto bg-white rounded-lg shadow">
        <table className="min-w-[640px] w-full text-sm">
          <thead className="bg-[#4A1A4D] text-white"><tr>{columns.map((c) => <th key={c.label} className="py-3 px-4 text-left">{c.label}</th>)}<th className="py-3 px-4 text-right">Actions</th></tr></thead>
          <tbody>
            {rows.length === 0 && <tr><td colSpan={columns.length + 1} className="py-6 text-center text-gray-500">Nothing here yet.</td></tr>}
            {rows.map((r) => (
              <tr key={r._id} className="border-b border-gray-100 hover:bg-[#F6EDF6]">
                {columns.map((c) => <td key={c.label} className="py-3 px-4">{c.render(r)}</td>)}
                <td className="py-3 px-4 text-right whitespace-nowrap">
                  <button onClick={() => edit(r)} className="px-3 py-1.5 bg-[#6F2870] hover:bg-[#4A1A4D] text-white rounded-lg text-xs font-semibold mr-1">Edit</button>
                  <button onClick={() => remove(r)} className="px-3 py-1.5 bg-red-700 text-white rounded-lg text-xs font-semibold">Delete</button></td>
              </tr>))}
          </tbody>
        </table>
      </div>

      {form && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50" onClick={() => setForm(null)}>
          <form onSubmit={save} onClick={(e) => e.stopPropagation()} className="bg-white rounded-xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto p-6 space-y-4">
            <h2 className="text-xl font-bold text-[#6F2870]">{form._id ? 'Edit' : 'Add'} {title}</h2>
            {fields.map((f) => (
              <div key={f.key}><label className="block text-sm font-medium text-gray-700 mb-1">{f.label}</label>
                {f.type === 'textarea' ? <textarea rows="4" className={cls} value={form[f.key] ?? ''} required={f.required !== false} onChange={(e) => setForm({ ...form, [f.key]: e.target.value })} />
                : ['select', 'student', 'subject'].includes(f.type) ? (
                  <select className={cls} required={f.required !== false} value={form[f.key]?._id ?? form[f.key] ?? ''} onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}>
                    <option value="">Select…</option>{optionsFor(f).map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
                ) : <input className={cls} type={f.type || 'text'} step={f.type === 'number' ? 'any' : undefined} required={f.required !== false} value={form[f.key] ?? ''} onChange={(e) => setForm({ ...form, [f.key]: e.target.value })} />}
              </div>))}
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setForm(null)} className="px-4 py-2 rounded-lg bg-gray-200 font-semibold">Cancel</button>
              <button className="px-5 py-2 rounded-lg bg-[#1F7A4D] hover:bg-[#17603B] text-white font-semibold">Save</button></div>
          </form>
        </div>)}
    </div>
  );
}
