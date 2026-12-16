import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext.jsx';

const I = {
  dash: <><rect x="3" y="3" width="7" height="9" rx="1" /><rect x="14" y="3" width="7" height="5" rx="1" /><rect x="14" y="12" width="7" height="9" rx="1" /><rect x="3" y="16" width="7" height="5" rx="1" /></>,
  users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
  book: <><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" /></>,
  cal: <><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></>,
  check: <><path d="M9 11l3 3L22 4" /><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" /></>,
  award: <><circle cx="12" cy="8" r="6" /><path d="M15.48 12.89 17 22l-5-3-5 3 1.52-9.11" /></>,
  card: <><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20" /></>,
  bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" /></>,
  out: <><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><path d="M16 17l5-5-5-5M21 12H9" /></>,
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
};
const Svg = ({ d, className = 'w-[18px] h-[18px]' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{I[d]}</svg>
);

const LINKS = [['/', 'Dashboard', 'dash'], ['/students', 'Students', 'users'], ['/subjects', 'Subjects', 'book'], ['/timetable', 'Timetable', 'cal'],
  ['/attendance', 'Attendance', 'check'], ['/results', 'Results', 'award'], ['/fees', 'Fees', 'card'], ['/notices', 'Notices', 'bell']];

export default function Layout() {
  const { admin, signOut } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const today = new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const logout = () => { signOut(); navigate('/login'); };

  const sidebar = (
    <>
      <div className="h-16 px-5 flex items-center gap-3 border-b border-white/10 shrink-0">
        <img src="/logo.png" alt="" className="h-9 w-auto" />
        <div className="leading-tight"><div className="text-sm font-semibold">NCBA&E</div><div className="text-xs text-white/60">Administration</div></div>
      </div>
      <nav className="flex-1 py-4 pr-3 space-y-0.5 overflow-y-auto">
        {LINKS.map(([to, label, icon]) => (
          <NavLink key={to} to={to} end={to === '/'} onClick={() => setOpen(false)}
            className={({ isActive }) => `flex items-center gap-3 pl-5 pr-3 py-2.5 text-sm font-medium rounded-r-md border-l-2 transition ${isActive ? 'border-[#D4A66A] bg-white/10 text-white' : 'border-transparent text-white/70 hover:text-white hover:bg-white/5'}`}>
            <Svg d={icon} />{label}
          </NavLink>
        ))}
      </nav>
      <div className="p-3 border-t border-white/10 shrink-0">
        <button onClick={logout} className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-white/70 hover:text-white hover:bg-white/5 rounded-md transition"><Svg d="out" />Sign out</button>
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-[#F4F5F7] text-gray-800">
      <aside className="hidden md:flex fixed inset-y-0 left-0 w-60 flex-col bg-[#2E0F33] text-white">{sidebar}</aside>
      {open && (
        <div className="md:hidden fixed inset-0 z-40">
          <div className="absolute inset-0 bg-black/50" onClick={() => setOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-64 flex flex-col bg-[#2E0F33] text-white">{sidebar}</aside>
        </div>
      )}
      <div className="md:pl-60 min-h-screen flex flex-col">
        <header className="sticky top-0 z-30 h-16 bg-white border-b border-gray-200 px-4 sm:px-8 flex items-center gap-3">
          <button onClick={() => setOpen(true)} aria-label="Open menu" className="md:hidden -ml-1 p-2 rounded-md text-gray-600 hover:bg-gray-100"><Svg d="menu" className="w-5 h-5" /></button>
          <div className="text-sm text-gray-500 truncate">{today}</div>
          <div className="ml-auto flex items-center gap-3 min-w-0">
            <span className="hidden sm:inline text-sm text-gray-600 truncate">{admin.email}</span>
            <div className="w-8 h-8 shrink-0 rounded-full bg-[#6F2870] text-white text-sm font-semibold flex items-center justify-center uppercase">{admin.email?.[0] || 'A'}</div>
          </div>
        </header>
        <main className="flex-1 p-4 sm:p-8 w-full max-w-[1400px]"><Outlet /></main>
      </div>
    </div>
  );
}
