import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext.jsx';
import { api } from '../api.js';

export default function SignIn() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { signIn } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await api('/auth/login', { method: 'POST', body: { email, password } });
      signIn(data.token, data.user);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Sign in failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center w-full py-10 bg-gray-50">
      <div className="flex flex-col items-center p-6 bg-white rounded-lg shadow-xl max-w-md w-full border-t-4 border-[#D4A66A]">
        <img src="/logo.png" alt="NCBA&E" className="h-16 mb-3" />
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Student Sign In</h2>
        <form onSubmit={handleSubmit} className="w-full space-y-5">
          <div>
            <label htmlFor="email" className="block text-gray-700 text-sm font-medium mb-2">Email Address</label>
            <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="your.email@example.com"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B07A2E]" />
          </div>
          <div>
            <label htmlFor="password" className="block text-gray-700 text-sm font-medium mb-2">Password</label>
            <input type="password" id="password" value={password} onChange={(e) => setPassword(e.target.value)} required placeholder="Your password"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B07A2E]" />
          </div>
          {error && <p className="text-red-600 text-sm font-medium">{error}</p>}
          <button type="submit" disabled={loading}
            className="w-full px-6 py-3 bg-[#1F7A4D] text-white font-semibold rounded-xl shadow-md hover:bg-[#17603B] transition disabled:opacity-50">
            {loading ? 'Signing In...' : 'Sign In'}
          </button>
        </form>
        <p className="mt-6 text-sm text-gray-600">New student? <Link to="/register" className="text-[#6F2870] font-semibold hover:underline">Register here</Link></p>
        <Link to="/" className="mt-2 text-[#6F2870] hover:underline text-sm">Back to Home</Link>
      </div>
    </div>
  );
}
