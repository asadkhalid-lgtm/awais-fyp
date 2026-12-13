import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api.js';
import { useAuth } from '../AuthContext.jsx';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { signIn } = useAuth();
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault(); setError(''); setLoading(true);
    try {
      const d = await api('/auth/admin-login', { method: 'POST', body: { email, password } });
      signIn(d.token, d.user); navigate('/');
    } catch (err) { setError(err.message); } finally { setLoading(false); }
  };
  const cls = 'w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8E3490]';
  return (
    <div className="min-h-screen flex items-center justify-center bg-[linear-gradient(to_bottom,#4A1A4D,#8E3490)] p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-md w-full overflow-hidden">
        <div className="bg-[#800000] text-center py-6">
          <img src="/logo.png" alt="NCBA&E" className="h-20 mx-auto mb-2" />
          <h1 className="text-white font-bold text-lg px-4">National College Of Business Administration and Economics</h1>
        </div>
        <form onSubmit={submit} className="p-8 space-y-5">
          <h2 className="text-2xl font-bold text-gray-800 text-center">Admin Login</h2>
          <div><label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <input type="email" className={cls} value={email} onChange={(e) => setEmail(e.target.value)} required /></div>
          <div><label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
            <input type="password" className={cls} value={password} onChange={(e) => setPassword(e.target.value)} required /></div>
          {error && <p className="text-red-600 text-sm font-medium">{error}</p>}
          <button disabled={loading} className="w-full py-3 bg-[#800000] text-white font-semibold rounded-xl hover:bg-[#660000] transition disabled:opacity-50">
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
}
