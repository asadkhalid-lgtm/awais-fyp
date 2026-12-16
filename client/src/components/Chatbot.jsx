import { useEffect, useRef, useState } from 'react';
import { api } from '../api.js';
import { useAuth } from '../AuthContext.jsx';

// Simple chat-bubble icon (with typing dots)
const Icon = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H4l2.2-3.3A8.5 8.5 0 1 1 21 11.5z" />
    <circle cx="8.5" cy="11.5" r=".9" fill="currentColor" stroke="none" />
    <circle cx="12.5" cy="11.5" r=".9" fill="currentColor" stroke="none" />
    <circle cx="16.5" cy="11.5" r=".9" fill="currentColor" stroke="none" />
  </svg>
);

const time = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

export default function Chatbot() {
  const { loggedInUser } = useAuth();
  const [open, setOpen] = useState(false);
  const [badge, setBadge] = useState(true);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([{ role: 'assistant', content: 'Hello! 👋 I\'m the NCBA&E AI assistant. Ask me about the portal, admissions, programs, timetable or fees.', at: time() }]);
  const box = useRef(null);

  useEffect(() => { box.current?.scrollTo({ top: box.current.scrollHeight, behavior: 'smooth' }); }, [messages, loading, open]);

  const send = async (text) => {
    const content = (text ?? input).trim();
    if (!content || loading) return;
    const next = [...messages, { role: 'user', content, at: time() }];
    setMessages(next); setInput(''); setLoading(true);
    try {
      const { reply } = await api('/chat', { method: 'POST', body: { messages: next.map(({ role, content }) => ({ role, content })) } });
      setMessages((m) => [...m, { role: 'assistant', content: reply, at: time() }]);
    } catch {
      setMessages((m) => [...m, { role: 'assistant', content: 'Oops! Something went wrong. Please try again.', at: time() }]);
    } finally { setLoading(false); }
  };

  const chips = loggedInUser ? ['My timetable', 'My fees', 'My subjects'] : ['How do I apply?', 'Programs list', 'Contact'];

  return (
    <>
      {open && (
        <div className="fixed bottom-24 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-96 h-[32rem] max-h-[75vh] flex flex-col rounded-2xl shadow-2xl overflow-hidden border border-gray-200 bg-white">
          <div className="bg-[linear-gradient(to_right,#2E0F33,#6F2870)] text-white px-4 py-3 flex items-center gap-3 border-b-2 border-[#D4A66A]">
            <div className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center text-[#D4A66A]"><Icon className="w-6 h-6" /></div>
            <div className="flex-1 leading-tight">
              <div className="font-semibold">NCBA&E Assistant</div>
              <div className="text-xs text-white/80 flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-[#2E9461]" />{loading ? 'Typing...' : 'Online'}</div>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Close chat" className="w-8 h-8 rounded-full hover:bg-white/15 text-xl leading-none flex items-center justify-center">×</button>
          </div>
          <div ref={box} className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
            {messages.map((m, i) => (
              <div key={i} className={`flex items-end gap-2 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                {m.role !== 'user' && <div className="w-7 h-7 shrink-0 rounded-full bg-[#F1E0F2] text-[#6F2870] flex items-center justify-center"><Icon className="w-4 h-4" /></div>}
                <div className={`max-w-[78%] px-3.5 py-2.5 text-sm whitespace-pre-line ${m.role === 'user' ? 'bg-[#6F2870] text-white rounded-2xl rounded-br-sm' : 'bg-white text-gray-800 border border-gray-200 rounded-2xl rounded-bl-sm shadow-sm'}`}>
                  {m.content}
                  <div className={`text-[10px] mt-1 ${m.role === 'user' ? 'text-white/70 text-right' : 'text-gray-400'}`}>{m.at}</div>
                </div>
              </div>))}
            {loading && <div className="flex items-end gap-2"><div className="w-7 h-7 shrink-0 rounded-full bg-[#F1E0F2] text-[#6F2870] flex items-center justify-center"><Icon className="w-4 h-4" /></div>
              <div className="bg-white border border-gray-200 rounded-2xl rounded-bl-sm px-4 py-3 shadow-sm flex gap-1">
                {[0, 150, 300].map((d) => <span key={d} className="w-2 h-2 rounded-full bg-[#B07A2E] animate-bounce" style={{ animationDelay: `${d}ms` }} />)}</div></div>}
            {messages.length === 1 && <div className="flex flex-wrap gap-2 pt-1">{chips.map((c) => (
              <button key={c} onClick={() => send(c)} className="px-3 py-1.5 rounded-full bg-white border border-[#D4A66A] text-[#6F2870] text-xs font-semibold hover:bg-[#FBF3E3] transition">{c}</button>))}</div>}
          </div>
          <form onSubmit={(e) => { e.preventDefault(); send(); }} className="flex items-center gap-2 p-3 bg-white border-t border-gray-200">
            <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Type your message..." maxLength={1000}
              className="flex-1 px-4 py-2.5 rounded-xl bg-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-[#D4A66A]" />
            <button disabled={loading || !input.trim()} aria-label="Send" className="w-10 h-10 rounded-xl bg-[#1F7A4D] hover:bg-[#17603B] text-white flex items-center justify-center disabled:opacity-50 transition">
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor"><path d="M2 21l21-9L2 3v7l15 2-15 2z" /></svg></button>
          </form>
        </div>)}

      <button onClick={() => { setOpen((o) => !o); setBadge(false); }} aria-label="Chat with us"
        className="fixed bottom-5 right-4 sm:right-6 z-50 w-14 h-14 rounded-full bg-[#6F2870] hover:bg-[#4A1A4D] text-white shadow-xl border-2 border-[#D4A66A] flex items-center justify-center transition hover:scale-110">
        {open ? <span className="text-3xl leading-none">×</span> : <Icon className="w-7 h-7" />}
        {badge && !open && <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#D4A66A] text-[#2E0F33] text-xs font-bold flex items-center justify-center">1</span>}
      </button>
    </>
  );
}