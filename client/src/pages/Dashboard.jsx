import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../AuthContext.jsx';
import { api } from '../api.js';
import NotificationBell from '../components/NotificationBell.jsx';
import { downloadChallan, downloadResult } from '../utils/pdf.js';
import { StatGrid, Panel, HBar, VBar, Donut, COLORS } from '../components/Charts.jsx';

const TABS = [
  ['overview', 'Overview'], ['timetable', 'Timetable'], ['subjects', 'Subjects'], ['attendance', 'Attendance'],
  ['results', 'Results'], ['fees', 'Fee Challan'], ['notices', 'Notices'], ['profile', 'My Profile'],
];
import { programNames as PROGRAMS } from '../data/degreePrograms.js';
const inputCls = 'w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B07A2E]';

function RegistrationForm({ email, onSubmitted }) {
  const [f, setF] = useState({ fullName: '', fatherName: '', phone: '', matricMarks: '', intermediateMarks: '', address: '', highSchoolMarks: '', programSelection: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault(); setError('');
    setLoading(true);
    try {
      await api('/student/details', { method: 'POST', body: { ...f, matricMarks: +f.matricMarks, intermediateMarks: +f.intermediateMarks, highSchoolMarks: +f.highSchoolMarks } });
      onSubmitted();
    } catch (err) { setError(err.message); } finally { setLoading(false); }
  };
  const field = (k, label, type = 'text', extra = {}) => (
    <div key={k}><label className="block text-gray-700 text-sm font-medium mb-2">{label}</label>
      <input className={inputCls} type={type} value={f[k]} onChange={set(k)} required {...extra} /></div>
  );
  return (
    <form onSubmit={submit} className="space-y-4 text-left max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-800 text-center">Complete Your Student Registration</h2>
      <p className="text-gray-600 text-center">Fill in your details. The admin will review and approve your registration.</p>
      {field('fullName', 'Full Name', 'text')}
      {field('fatherName', "Father's Name", 'text')}
      {field('phone', 'Phone Number', 'tel')}
      <div><label className="block text-gray-700 text-sm font-medium mb-2">Email (from account)</label>
        <input className={inputCls + ' bg-gray-100'} value={email} disabled /></div>
      <div className="grid sm:grid-cols-3 gap-4">
        {field('matricMarks', 'Matric Marks', 'number', { step: '0.1' })}
        {field('intermediateMarks', 'Intermediate Marks', 'number', { step: '0.1' })}
        {field('highSchoolMarks', 'High School Marks', 'number', { step: '0.1' })}
      </div>
      {field('address', 'Address', 'text')}
      <div><label className="block text-gray-700 text-sm font-medium mb-2">Program Selection</label>
        <select className={inputCls} value={f.programSelection} onChange={set('programSelection')} required>
          <option value="">Select a Program</option>
          {PROGRAMS.map((p) => <option key={p}>{p}</option>)}
        </select></div>
      {error && <p className="text-red-600 text-sm font-medium">{error}</p>}
      <button disabled={loading} className="w-full px-6 py-3 bg-[#1F7A4D] text-white font-semibold rounded-xl hover:bg-[#17603B] transition disabled:opacity-50">
        {loading ? 'Submitting...' : 'Submit Registration Details'}
      </button>
    </form>
  );
}

const Table = ({ head, children }) => (
  <div className="overflow-x-auto bg-white rounded-lg border border-gray-200"><table className="min-w-[560px] w-full">
    <thead><tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wide border-b border-gray-200">{head.map((h) => <th key={h} className="py-3 px-4 text-left font-medium">{h}</th>)}</tr></thead>
    <tbody className="text-gray-700 text-sm">{children}</tbody>
  </table></div>
);
const Empty = ({ children }) => <div className="bg-white rounded-lg border border-gray-200 text-gray-500 py-12 text-center text-sm">{children}</div>;
const Td = ({ children, className = '' }) => <td className={`py-3 px-4 border-b border-gray-100 ${className}`}>{children}</td>;

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const hrs = (r) => { const [a, b] = r.startTime.split(':').map(Number), [c, d] = r.endTime.split(':').map(Number); return (c * 60 + d - a * 60 - b) / 60; };
const attPct = (a) => (a.totalClasses ? Math.round((a.attended / a.totalClasses) * 100) : 0);
const total = (r) => r.midterm + r.sessional + r.final;
const grade = (p) => (p >= 80 ? 'A' : p >= 70 ? 'B' : p >= 60 ? 'C' : p >= 50 ? 'D' : 'F');
const pkr = (n) => `PKR ${n.toLocaleString()}`;
const sumAtt = (rows) => { const a = rows.reduce((s, x) => s + x.attended, 0), t = rows.reduce((s, x) => s + x.totalClasses, 0); return { a, t, pct: t ? Math.round((a / t) * 100) : 0 }; };
const feeSum = (rows) => { const paid = rows.filter((f) => f.status === 'paid').reduce((s, f) => s + f.amount, 0); const all = rows.reduce((s, f) => s + f.amount, 0); return { paid, due: all - paid, all }; };
const attBars = (rows) => rows.map((a) => ({ label: a.subject?.name || '—', value: attPct(a), color: attPct(a) < 75 ? COLORS.red : COLORS.purple }));
const markBars = (rows) => rows.map((r) => ({ label: r.subject?.name || '—', value: total(r), color: total(r) < 50 ? COLORS.red : COLORS.purple }));
const feeDonut = (f) => [{ label: 'Paid', value: f.paid, color: COLORS.purple }, { label: 'Due', value: f.due, color: COLORS.gold }];

// Group attendance/result rows by the semester of their subject (newest semester first)
const bySemester = (rows) => {
  const m = new Map();
  rows.forEach((r) => { const s = r.subject?.semester || 0; m.set(s, [...(m.get(s) || []), r]); });
  return [...m.entries()].sort((a, b) => b[0] - a[0]);
};
const SemHeading = ({ sem, current }) => (
  <div className="flex items-center gap-3 mb-4 pb-2 border-b-2 border-[#D4A66A]">
    <h3 className="text-lg font-semibold text-[#6F2870]">{sem ? `Semester ${sem}` : 'Other'}</h3>
    {current && <span className="px-2 py-0.5 rounded-md bg-[#E8F5EE] text-[#17603B] text-xs font-medium">Current</span>}
  </div>
);

function Overview({ d: all, semester }) {
  // Overview shows the current semester only
  const inSem = (rows) => rows.filter((r) => r.subject?.semester === semester);
  const d = { ...all, attendance: inSem(all.attendance), results: inSem(all.results) };
  const att = sumAtt(d.attendance), fee = feeSum(d.fees), res = d.results;
  const avg = res.length ? Math.round(res.reduce((s, r) => s + total(r), 0) / res.length) : 0;
  const perDay = DAYS.map((day) => ({ label: day.slice(0, 3), value: d.timetable.filter((r) => r.day === day).reduce((s, r) => s + hrs(r), 0) })).filter((x) => x.value);
  return (
    <>
      <StatGrid items={[
        ['Subjects', d.subjects.length, `${d.subjects.reduce((s, x) => s + (x.creditHours || 0), 0)} credit hours`],
        ['Classes / Week', d.timetable.length, `${d.timetable.reduce((s, r) => s + hrs(r), 0)} hours`, COLORS.purple],
        ['Attendance', d.attendance.length ? `${att.pct}%` : '—', d.attendance.length ? `${att.a} of ${att.t} classes` : 'not recorded yet', att.pct && att.pct < 75 ? COLORS.red : COLORS.dark],
        ['Average Marks', res.length ? `${avg} / 100` : '—', res.length ? `Grade ${grade(avg)}` : 'no results yet', COLORS.gold],
        ['Fee Due', pkr(fee.due), `${pkr(fee.paid)} paid`, fee.due ? COLORS.gold : COLORS.green],
        ['Notices', d.notices.length, 'for your semester', COLORS.dark],
      ]} />
      <div className="grid lg:grid-cols-2 gap-4">
        <Panel title="Attendance by Subject"><HBar max={100} unit="%" data={attBars(d.attendance)} /></Panel>
        <Panel title="Marks by Subject (out of 100)"><VBar max={100} data={markBars(res)} /></Panel>
        <Panel title="Class Hours per Day"><VBar unit="h" height={110} data={perDay} /></Panel>
        <Panel title="Fee Status"><Donut format={(n) => n.toLocaleString()} center={fee.all ? `${Math.round((fee.paid / fee.all) * 100)}%` : '0%'} data={feeDonut(fee)} /></Panel>
      </div>
    </>
  );
}
const fmt = (t) => { const [h, m] = t.split(':').map(Number); return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${h >= 12 ? 'PM' : 'AM'}`; };
function Timetable({ rows }) {
  if (!rows.length) return <Empty>No timetable has been published for your semester yet.</Empty>;
  const perDay = DAYS.map((day) => ({ label: day.slice(0, 3), value: rows.filter((r) => r.day === day).reduce((s, r) => s + hrs(r), 0) })).filter((x) => x.value);
  return (
    <>
      <StatGrid items={[['Classes / Week', rows.length], ['Hours / Week', `${rows.reduce((s, r) => s + hrs(r), 0)}h`, null, COLORS.purple], ['Subjects', new Set(rows.map((r) => r.subject)).size, null, COLORS.gold], ['Class Days', perDay.length, perDay.map((d) => d.label).join(', '), COLORS.dark]]} />
      <Table head={['Day', 'Subject', 'Timing', 'Room', 'Teacher']}>
        {rows.map((r) => (
          <tr key={r._id} className="hover:bg-gray-50">
            <Td className="font-semibold text-[#6F2870]">{r.day}</Td><Td className="font-medium">{r.subject}</Td>
            <Td className="whitespace-nowrap">{fmt(r.startTime)} – {fmt(r.endTime)}</Td><Td>{r.room || '—'}</Td><Td>{r.teacher || '—'}</Td>
          </tr>))}
      </Table>
    </>
  );
}
function Subjects({ rows }) {
  if (!rows.length) return <Empty>No subjects found for your semester.</Empty>;
  const credits = rows.reduce((s, x) => s + (x.creditHours || 0), 0);
  return (
    <>
      <StatGrid items={[['Subjects', rows.length], ['Credit Hours', credits, null, COLORS.purple], ['Avg Credit Hours', (credits / rows.length).toFixed(1), null, COLORS.gold], ['Teacher Assigned', `${rows.filter((x) => x.teacher).length} / ${rows.length}`, null, COLORS.dark]]} />
      <Table head={['Code', 'Subject', 'Credit Hours', 'Teacher']}>{rows.map((s) => (
        <tr key={s._id} className="hover:bg-gray-50"><Td>{s.code}</Td><Td className="font-medium">{s.name}</Td><Td>{s.creditHours}</Td><Td>{s.teacher || '—'}</Td></tr>))}</Table>
    </>
  );
}
function Attendance({ rows, profile }) {
  if (!rows.length) return <Empty>No attendance has been recorded yet.</Empty>;
  return <>{bySemester(rows).map(([sem, list]) => (
    <section key={sem} className="mb-10"><SemHeading sem={sem} current={sem === profile.semester} /><AttendanceSection rows={list} /></section>
  ))}</>;
}
function AttendanceSection({ rows }) {
  const s = sumAtt(rows), low = rows.filter((a) => attPct(a) < 75).length, best = [...rows].sort((a, b) => attPct(b) - attPct(a))[0];
  return (
    <>
      <StatGrid items={[['Overall Attendance', `${s.pct}%`, `${s.a} of ${s.t} classes`, s.pct < 75 ? COLORS.red : COLORS.purple], ['Subjects Below 75%', low, low ? 'short attendance' : 'all good', low ? COLORS.red : COLORS.dark], ['Best Subject', best.subject?.name, `${attPct(best)}%`, COLORS.gold], ['Classes Missed', s.t - s.a, null, COLORS.green]]} />
      <Panel title="Attendance by Subject" className="mb-6"><HBar max={100} unit="%" data={attBars(rows)} /></Panel>
      <Table head={['Subject', 'Total Classes', 'Attended', 'Percentage']}>{rows.map((a) => {
        const pct = attPct(a);
        return <tr key={a._id}><Td className="font-medium">{a.subject?.name}</Td><Td>{a.totalClasses}</Td><Td>{a.attended}</Td>
          <Td><span className={`font-semibold ${pct < 75 ? 'text-red-600' : 'text-[#1F7A4D]'}`}>{pct}%</span>{pct < 75 && <span className="text-xs text-red-500 ml-2">short</span>}</Td></tr>;
      })}</Table>
    </>
  );
}
function Results({ rows, profile }) {
  if (!rows.length) return <Empty>No results have been published yet.</Empty>;
  return <>{bySemester(rows).map(([sem, list]) => (
    <section key={sem} className="mb-10"><SemHeading sem={sem} current={sem === profile.semester} /><ResultSection rows={list} profile={{ ...profile, semester: sem }} /></section>
  ))}</>;
}
function ResultSection({ rows, profile }) {
  const obtained = rows.reduce((s, r) => s + total(r), 0), max = rows.length * 100, pct = Math.round((obtained / max) * 100);
  const best = [...rows].sort((a, b) => total(b) - total(a))[0];
  return (
    <>
      <StatGrid items={[['Total Marks', `${obtained} / ${max}`, null], ['Percentage', `${pct}%`, `Grade ${grade(pct)}`, COLORS.purple], ['Subjects Passed', `${rows.filter((r) => total(r) >= 50).length} / ${rows.length}`, 'pass mark 50', COLORS.dark], ['Best Subject', best.subject?.name, `${total(best)} / 100`, COLORS.gold]]} />
      <Panel title="Marks by Subject (out of 100)" className="mb-6"><VBar max={100} data={markBars(rows)} /></Panel>
      <div className="flex justify-end mb-3"><button onClick={() => downloadResult(rows, profile)} className="px-4 py-2 bg-[#1F7A4D] hover:bg-[#17603B] text-white rounded-md text-sm font-medium transition">Download Semester {profile.semester} Result Card (PDF)</button></div>
      <Table head={['Subject', 'Midterm', 'Sessional', 'Final', 'Total', 'Grade']}>{rows.map((r) => (
        <tr key={r._id}><Td className="font-medium">{r.subject?.name}</Td><Td>{r.midterm}</Td><Td>{r.sessional}</Td><Td>{r.final}</Td>
          <Td className="font-semibold">{total(r)}</Td><Td><span className={grade(total(r)) === 'F' ? 'text-red-600 font-semibold' : 'font-semibold text-[#1F7A4D]'}>{grade(total(r))}</span></Td></tr>))}</Table>
    </>
  );
}
function Fees({ rows, profile }) {
  if (!rows.length) return <Empty>No fee challans issued.</Empty>;
  const f = feeSum(rows);
  return (
    <>
      <StatGrid items={[['Total Billed', pkr(f.all)], ['Paid', pkr(f.paid), `${rows.filter((x) => x.status === 'paid').length} challan(s)`, COLORS.purple], ['Due', pkr(f.due), `${rows.filter((x) => x.status !== 'paid').length} challan(s)`, f.due ? COLORS.gold : COLORS.green], ['Paid So Far', `${f.all ? Math.round((f.paid / f.all) * 100) : 0}%`, null, COLORS.gold]]} />
      <Panel title="Fee Status" className="mb-6"><Donut format={(n) => n.toLocaleString()} center={`${f.all ? Math.round((f.paid / f.all) * 100) : 0}%`} data={feeDonut(f)} /></Panel>
      <Table head={['Description', 'Amount (PKR)', 'Due Date', 'Status', 'Challan']}>{rows.map((x) => (
        <tr key={x._id}><Td className="font-medium">{x.title}</Td><Td>{x.amount.toLocaleString()}</Td><Td>{x.dueDate ? new Date(x.dueDate).toLocaleDateString() : '—'}</Td>
          <Td><span className={`px-2 py-0.5 rounded-md text-xs font-medium ${x.status === 'paid' ? 'bg-[#E8F5EE] text-[#17603B]' : 'bg-[#FBF3E3] text-[#9A6A1F]'}`}>{x.status}</span></Td>
          <Td><button onClick={() => downloadChallan(x, profile)} className="px-3 py-1.5 bg-[#1F7A4D] hover:bg-[#17603B] text-white rounded-md text-xs font-medium whitespace-nowrap transition">Download PDF</button></Td></tr>))}</Table>
    </>
  );
}
function Notices({ rows }) {
  if (!rows.length) return <Empty>No notices right now.</Empty>;
  const month = rows.filter((n) => { const d = new Date(n.createdAt), now = new Date(); return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear(); }).length;
  return (
    <>
      <StatGrid items={[['Total Notices', rows.length], ['This Month', month, null, COLORS.purple], ['Latest', new Date(rows[0].createdAt).toLocaleDateString(), null, COLORS.gold]]} />
      <div className="space-y-4">{rows.map((n) => (
        <div key={n._id} className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="flex justify-between gap-2"><h3 className="font-semibold text-gray-800">{n.title}</h3><span className="text-xs text-gray-500">{new Date(n.createdAt).toLocaleDateString()}</span></div>
          <p className="text-gray-700 text-sm mt-1 whitespace-pre-line">{n.body}</p></div>))}</div>
    </>
  );
}
function Profile({ d, email, semester }) {
  const rows = [['Full Name', d.fullName], ['Father\'s Name', d.fatherName], ['Email', email], ['Phone', d.phone], ['Address', d.address], ['Program', d.programSelection], ['Current Semester', semester], ['Matric Marks', d.matricMarks], ['Intermediate Marks', d.intermediateMarks], ['High School Marks', d.highSchoolMarks]];
  return <div className="grid sm:grid-cols-2 gap-3">{rows.map(([k, v]) => (
    <div key={k} className="bg-white border border-gray-200 rounded-lg p-4"><div className="text-xs font-medium text-gray-500">{k}</div><div className="font-medium text-gray-900 mt-1">{v}</div></div>))}</div>;
}

export default function Dashboard() {
  const { loggedInUser, setLoggedInUser, signOut } = useAuth();
  const navigate = useNavigate();
  const [me, setMe] = useState(null);
  const [status, setStatus] = useState('loading');
  const [tab, setTab] = useState('overview');
  const [data, setData] = useState({});
  const [error, setError] = useState('');

  const loadMe = async () => {
    try {
      const m = await api('/student/me');
      setMe(m); setStatus(m.user.registrationStatus);
      setLoggedInUser((u) => ({ ...u, registrationStatus: m.user.registrationStatus, semester: m.user.semester }));
    } catch (err) {
      if (!localStorage.getItem('token')) return navigate('/sign-in');
      setError(err.message); setStatus('error');
    }
  };
  useEffect(() => { loadMe(); }, []);

  const KEYS = ['timetable', 'subjects', 'attendance', 'results', 'fees', 'notices'];
  const fetchKeys = (keys, quiet) => keys.forEach((k) =>
    api(`/student/${k}`).then((rows) => setData((d) => ({ ...d, [k]: rows }))).catch((e) => { if (!quiet) setError(e.message); }));

  // Always re-fetch when a tab is opened (cached data stays visible meanwhile, so no flicker)
  useEffect(() => {
    if (status !== 'approved' || tab === 'profile') return;
    fetchKeys(tab === 'overview' ? KEYS : [tab]);
  }, [tab, status]);

  // Called by the notification bell when new notifications arrive: refresh the matching data without reload
  const TYPE_KEY = { notice: 'notices', timetable: 'timetable', fee: 'fees', result: 'results', attendance: 'attendance' };
  const onNewNotifications = (types) => {
    if (types.includes('status')) { loadMe(); fetchKeys(KEYS, true); return; } // approval / semester change affects everything
    fetchKeys([...new Set(types.map((t) => TYPE_KEY[t]).filter(Boolean))], true);
  };

  const logout = () => { signOut(); navigate('/sign-in'); };
  if (status === 'loading') return <div className="min-h-screen flex items-center justify-center text-gray-600">Loading dashboard...</div>;
  if (status === 'error') return (
    <div className="min-h-screen flex items-center justify-center"><div className="bg-white p-8 rounded-lg border border-gray-200 text-center">
      <h2 className="text-2xl font-bold text-red-600 mb-4">Error Loading Dashboard</h2><p className="mb-6">{error}</p>
      <button onClick={logout} className="px-4 py-2 bg-[#1F7A4D] hover:bg-[#17603B] text-white rounded-md">Sign Out</button></div></div>
  );

  const detail = me?.studentDetails;
  const initials = (detail?.fullName || loggedInUser?.email || 'S').split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase();
  return (
    <div className="min-h-screen bg-[#F4F5F7]">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <Link to="/" className="flex items-center gap-3 min-w-0">
            <img src="/logo.png" alt="" className="h-9 w-auto shrink-0" />
            <div className="leading-tight min-w-0"><div className="text-sm font-semibold text-gray-900 truncate">NCBA&E</div><div className="text-xs text-gray-500">Student Portal</div></div>
          </Link>
          <div className="flex items-center gap-3 text-sm">
            <NotificationBell onNew={onNewNotifications} onOpenTab={(t) => status === 'approved' && TABS.some(([k]) => k === t) && setTab(t)} />
            <span className="hidden md:inline text-gray-600">{loggedInUser?.email}</span>
            <button onClick={logout} className="px-3.5 py-1.5 rounded-md border border-gray-300 text-gray-700 hover:bg-gray-50 font-medium transition">Sign out</button>
          </div>
        </div>
      </header>

      {status !== 'approved' ? (
        <main className="max-w-3xl mx-auto p-4 py-10">
          <div className="bg-white p-6 sm:p-8 rounded-lg border border-gray-200">
            {status === 'incomplete' && <RegistrationForm email={me.user.email} onSubmitted={loadMe} />}
            {status === 'pending' && (
              <div className="text-center"><h2 className="text-xl font-semibold text-gray-900 mb-3">Registration awaiting approval</h2>
                <p className="text-gray-600 text-sm">Thank you for submitting your details! Your registration is under review. Your timetable and subjects will appear here once the admin approves you.</p>
                <button onClick={loadMe} className="mt-6 px-5 py-2.5 bg-[#1F7A4D] text-white rounded-md text-sm font-medium hover:bg-[#17603B]">Check status</button></div>
            )}
          </div>
        </main>
      ) : (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
          <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-5 flex items-center gap-4 mb-6">
            <div className="w-12 h-12 shrink-0 rounded-full bg-[#6F2870] text-white font-semibold flex items-center justify-center">{initials}</div>
            <div className="min-w-0 flex-1">
              <h1 className="text-lg font-semibold text-gray-900 truncate">{detail?.fullName}</h1>
              <p className="text-sm text-gray-500 truncate">{detail?.programSelection} · Semester {me.user.semester}</p>
            </div>
            <span className="hidden sm:inline px-2.5 py-1 rounded-md bg-[#E8F5EE] text-[#17603B] text-xs font-medium">Approved</span>
          </div>
          <div className="flex flex-col md:flex-row gap-6">
            <nav className="md:w-52 shrink-0 flex md:flex-col overflow-x-auto md:overflow-visible gap-1 md:sticky md:top-24 md:self-start">
              {TABS.map(([k, label]) => (
                <button key={k} onClick={() => setTab(k)}
                  className={`text-left whitespace-nowrap px-4 py-2.5 rounded-md text-sm font-medium transition md:border-l-2 md:rounded-l-none ${tab === k ? 'bg-white text-[#6F2870] border-[#D4A66A] shadow-[0_0_0_1px_#e5e7eb]' : 'text-gray-600 border-transparent hover:bg-white hover:text-gray-900'}`}>{label}</button>
              ))}
            </nav>
            <main className="flex-1 min-w-0">
              <h2 className="text-xl font-semibold text-gray-900 mb-5">{TABS.find(([k]) => k === tab)[1]}</h2>
              {error && <p className="text-red-600 text-sm mb-3">{error}</p>}
              {tab === 'profile' ? <Profile d={detail} email={me.user.email} semester={me.user.semester} />
                : (tab === 'overview' ? !KEYS.every((k) => data[k]) : !data[tab]) ? <Empty>Loading...</Empty>
                : tab === 'overview' ? <Overview d={data} semester={me.user.semester} />
                : { timetable: Timetable, subjects: Subjects, attendance: Attendance, results: Results, fees: Fees, notices: Notices }[tab]({ rows: data[tab], profile: { detail, email: me.user.email, semester: me.user.semester } })}
            </main>
          </div>
        </div>
      )}
    </div>
  );
}