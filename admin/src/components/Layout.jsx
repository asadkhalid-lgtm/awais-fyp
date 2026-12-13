import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext.jsx';

const LINKS = [['/', 'Dashboard'], ['/students', 'Students'], ['/subjects', 'Subjects'], ['/timetable', 'Timetable'],
  ['/attendance', 'Attendance'], ['/results', 'Results'], ['/fees', 'Fees'], ['/notices', 'Notices']];

export default function Layout() {
  const { admin, signOut } = useAuth();
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-gray-100">
      <aside className="md:w-60 bg-[#2E0F33] text-white md:min-h-screen shrink-0">
        <div className="flex md:flex-col items-center gap-2 p-4 md:py-6 border-b border-[#D4A66A]/40">
          <img src="/logo.png" alt="" className="h-12 md:h-20 w-auto" />
          <div className="font-bold md:text-center">NCBA&E<br className="hidden md:block" /> Admin Panel</div>
        </div>
        <nav className="flex md:flex-col overflow-x-auto p-2 gap-1">
          {LINKS.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === '/'}
              className={({ isActive }) => `whitespace-nowrap px-4 py-3 rounded-md font-medium transition ${isActive ? 'bg-[#D4A66A] text-[#2E0F33]' : 'hover:bg-[#4A1A4D] hover:text-[#D4A66A]'}`}>{label}</NavLink>
          ))}
        </nav>
      </aside>
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="bg-[linear-gradient(to_right,#2E0F33,#6F2870)] text-white px-6 py-4 flex justify-between items-center">
          <span className="text-sm opacity-90">{admin.email}</span>
          <button onClick={() => { signOut(); navigate('/login'); }} className="px-4 py-2 rounded-lg bg-white/15 hover:bg-[#D4A66A] hover:text-[#2E0F33] font-semibold text-sm transition">Sign Out</button>
        </header>
        <main className="p-4 sm:p-6"><Outlet /></main>
      </div>
    </div>
  );
}
