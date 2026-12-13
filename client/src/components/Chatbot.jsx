import { useEffect, useRef, useState } from 'react';
import { api } from '../api.js';
import { useAuth } from '../AuthContext.jsx';

const Icon = ({ className = 'w-8 h-8' }) => ( // WhatsApp-style bubble + phone
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2.5a9.5 9.5 0 0 0-8.1 14.4L2.7 21.3l4.5-1.2A9.5 9.5 0 1 0 12 2.5z" />
    <path fill="currentColor" stroke="none" d="M16.6 14.4c-.2-.1-1.3-.6-1.5-.7s-.4-.1-.5.1-.6.7-.7.9-.3.2-.5.1a6 6 0 0 1-3-2.6c-.2-.4.2-.4.6-1.2.1-.1 0-.3 0-.4l-.7-1.6c-.2-.4-.3-.4-.5-.4h-.4a.8.8 0 0 0-.6.3 2.4 2.4 0 0 0-.8 1.8c0 1 .7 2.1.8 2.2s1.5 2.3 3.6 3.2c1.3.6 1.9.6 2.6.5.4-.1 1.3-.5 1.5-1s.2-.9.1-1c0-.1-.2-.2-.5-.3z" />
  </svg>
);

const time = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

export default function Chatbot() {
  const { loggedInUser } = useAuth();
  const [open, setOpen] = useState(false);
  const [badge, setBadge] = useState(true);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([{ role: 'assistant', content: 'Assalam o Alaikum! 👋 Main NCBA&E ka AI assistant hn. Portal, admission, programs, timetable ya fee ke bare mein poochein.', at: time() }]);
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
      setMessages((m) => [...m, { role: 'assistant', content: 'Oops! Kuch masla aa gaya. Dobara try karein.', at: time() }]);
    } finally { setLoading(false); }
  };

  const chips = loggedInUser ? ['Mera timetable', 'Meri fee', 'Mere subjects'] : ['Admission kaise len?', 'Programs list', 'Contact'];

  return (
    <>
      {open && (
        <div className="fixed bottom-24 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-96 h-[32rem] max-h-[75vh] flex flex-col rounded-2xl shadow-2xl overflow-hidden border border-gray-200">
          <div className="bg-[#4A1A4D] text-white px-4 py-3 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center overflow-hidden"><img src="/logo.png" alt="" className="h-8 w-auto" /></div>
            <div className="flex-1 leading-tight"><div className="font-semibold">NCBA&E Assistant</div><div className="text-xs text-[#D4A66A]">{loading ? 'typing...' : 'online'}</div></div>
            <button onClick={() => setOpen(false)} aria-label="Close chat" className="text-2xl leading-none hover:text-[#D4A66A]">×</button>
          </div>
          <div ref={box} className="flex-1 overflow-y-auto p-3 space-y-2 bg-[#F6EDF6]">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] px-3 py-2 rounded-lg shadow text-sm whitespace-pre-line text-gray-800 ${m.role === 'user' ? 'bg-[#D3EDDF] rounded-tr-none' : 'bg-white rounded-tl-none'}`}>
                  {m.content}<div className="text-[10px] text-gray-500 text-right mt-1">{m.at}{m.role === 'user' && <span className="text-[#2E9461] ml-1">✓✓</span>}</div>
                </div>
              </div>))}
            {loading && <div className="flex"><div className="bg-white rounded-lg rounded-tl-none px-3 py-2 shadow text-gray-500 text-sm">● ● ●</div></div>}
            {messages.length === 1 && <div className="flex flex-wrap gap-2 pt-1">{chips.map((c) => (
              <button key={c} onClick={() => send(c)} className="px-3 py-1.5 rounded-full bg-white text-[#6F2870] text-xs font-semibold shadow hover:bg-[#FBF3E3]">{c}</button>))}</div>}
          </div>
          <form onSubmit={(e) => { e.preventDefault(); send(); }} className="flex items-center gap-2 p-2 bg-[#FBF3E3]">
            <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Type a message" maxLength={1000}
              className="flex-1 px-4 py-2 rounded-full bg-white text-sm focus:outline-none" />
            <button disabled={loading || !input.trim()} aria-label="Send" className="w-10 h-10 rounded-full bg-[#1F7A4D] hover:bg-[#17603B] text-white flex items-center justify-center disabled:opacity-50">
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor"><path d="M2 21l21-9L2 3v7l15 2-15 2z" /></svg></button>
          </form>
        </div>)}

      <button onClick={() => { setOpen((o) => !o); setBadge(false); }} aria-label="Chat with us"
        className="fixed bottom-5 right-4 sm:right-6 z-50 w-16 h-16 rounded-full bg-[#1F7A4D] hover:bg-[#17603B] text-white shadow-xl flex items-center justify-center transition hover:scale-110">
        {open ? <span className="text-3xl leading-none">×</span> : <Icon className="w-9 h-9" />}
        {badge && !open && <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#D4A66A] text-[#2E0F33] text-xs font-bold flex items-center justify-center">1</span>}
      </button>
    </>
  );
}
