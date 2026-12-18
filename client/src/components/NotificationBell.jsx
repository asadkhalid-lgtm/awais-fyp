import { useEffect, useRef, useState } from 'react';
import { api } from '../api.js';

const TYPES = {
  signup: ['Account', 'bg-blue-100 text-blue-700'], signin: ['Sign in', 'bg-gray-100 text-gray-700'],
  registration: ['Registration', 'bg-[#FBF3E3] text-[#9A6A1F]'], status: ['Status', 'bg-[#E8F5EE] text-[#17603B]'],
  fee: ['Fee', 'bg-amber-100 text-amber-800'], result: ['Result', 'bg-purple-100 text-[#6F2870]'],
  attendance: ['Attendance', 'bg-red-100 text-red-700'], notice: ['Notice', 'bg-sky-100 text-sky-700'], timetable: ['Timetable', 'bg-teal-100 text-teal-700'],
};
const ago = (d) => {
  const s = Math.max(1, Math.floor((Date.now() - new Date(d)) / 1000));
  if (s < 60) return 'just now'; if (s < 3600) return `${Math.floor(s / 60)} min ago`;
  if (s < 86400) return `${Math.floor(s / 3600)} hr ago`; return new Date(d).toLocaleDateString('en-GB');
};

const POLL_MS = 10000; // check for new notifications every 10 seconds

export default function NotificationBell({ onOpenTab, onNew }) {
  const [open, setOpen] = useState(false);
  const [data, setData] = useState({ items: [], unread: 0 });
  const box = useRef(null);
  const seen = useRef(null);   // ids already known; null until first load
  const onNewRef = useRef(onNew);
  onNewRef.current = onNew;

  const load = () => api('/student/notifications').then((res) => {
    setData(res);
    const ids = new Set(res.items.map((n) => n._id));
    if (seen.current) {
      const fresh = res.items.filter((n) => !seen.current.has(n._id));
      if (fresh.length && onNewRef.current) onNewRef.current(fresh.map((n) => n.type)); // tell dashboard to refresh its data
    }
    seen.current = ids;
  }).catch(() => {});

  useEffect(() => {
    load();
    const t = setInterval(() => { if (!document.hidden) load(); }, POLL_MS);
    const wake = () => { if (!document.hidden) load(); }; // refresh instantly when the student returns to the tab
    document.addEventListener('visibilitychange', wake); window.addEventListener('focus', wake);
    return () => { clearInterval(t); document.removeEventListener('visibilitychange', wake); window.removeEventListener('focus', wake); };
  }, []);
  useEffect(() => {
    const close = (e) => box.current && !box.current.contains(e.target) && setOpen(false);
    document.addEventListener('mousedown', close); return () => document.removeEventListener('mousedown', close);
  }, []);

  const toggle = () => { setOpen((o) => !o); if (!open) load(); };
  const readAll = async () => { await api('/student/notifications/read-all', { method: 'PATCH' }); load(); };
  const clear = async () => { await api('/student/notifications', { method: 'DELETE' }); load(); };
  const click = async (n) => {
    if (!n.read) { await api(`/student/notifications/${n._id}/read`, { method: 'PATCH' }); load(); }
    if (n.link && onOpenTab) { onOpenTab(n.link); setOpen(false); }
  };

  return (
    <div className="relative" ref={box}>
      <button onClick={toggle} aria-label="Notifications" className="relative p-2 rounded-md border border-gray-300 text-gray-700 hover:bg-gray-50 transition">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.4-1.4A2 2 0 0118 14.2V11a6 6 0 10-12 0v3.2a2 2 0 01-.6 1.4L4 17h5m6 0a3 3 0 11-6 0" /></svg>
        {data.unread > 0 && <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-red-600 text-white text-[10px] font-semibold flex items-center justify-center">{data.unread > 99 ? '99+' : data.unread}</span>}
      </button>
      {open && (
        <div className="fixed sm:absolute left-2 right-2 sm:left-auto sm:right-0 top-16 sm:top-auto sm:mt-2 sm:w-96 bg-white border border-gray-200 rounded-lg shadow-xl z-50">
          <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200">
            <h3 className="font-semibold text-gray-900 text-sm">Notifications {data.unread > 0 && <span className="text-gray-500 font-normal">({data.unread} new)</span>}</h3>
            <div className="flex gap-3 text-xs font-medium">
              <button onClick={readAll} disabled={!data.unread} className="text-[#6F2870] hover:underline disabled:text-gray-400 disabled:no-underline">Mark all read</button>
              <button onClick={clear} disabled={!data.items.length} className="text-red-600 hover:underline disabled:text-gray-400 disabled:no-underline">Clear</button>
            </div>
          </div>
          <div className="max-h-[26rem] overflow-y-auto">
            {!data.items.length && <p className="py-10 text-center text-sm text-gray-500">No notifications yet.</p>}
            {data.items.map((n) => {
              const [label, cls] = TYPES[n.type] || ['Info', 'bg-gray-100 text-gray-700'];
              return (
                <button key={n._id} onClick={() => click(n)} className={`w-full text-left px-4 py-3 border-b border-gray-100 last:border-0 hover:bg-gray-50 flex gap-3 ${n.read ? '' : 'bg-[#FBF7FC]'}`}>
                  <span className={`mt-1 w-2 h-2 rounded-full shrink-0 ${n.read ? 'bg-transparent' : 'bg-[#6F2870]'}`} />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center justify-between gap-2">
                      <span className={`px-1.5 py-0.5 rounded text-[10px] font-semibold ${cls}`}>{label}</span>
                      <span className="text-[11px] text-gray-500 shrink-0">{ago(n.createdAt)}</span>
                    </span>
                    <span className="block text-sm font-medium text-gray-900 mt-1">{n.title}</span>
                    {n.message && <span className="block text-xs text-gray-600 mt-0.5">{n.message}</span>}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}