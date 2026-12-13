import { useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api.js';

export default function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setSuccess('');
    if (password.length < 6) return setError('Password must be at least 6 characters long.');
    if (password !== confirmPassword) return setError('Passwords do not match.');
    setLoading(true);
    try {
      await api('/auth/register', { method: 'POST', body: { email, password, confirmPassword } });
      setSuccess('Registration successful! You can now sign in.');
      setEmail(''); setPassword(''); setConfirmPassword('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const input = 'w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B07A2E]';
  return (
    <div className="flex items-center justify-center w-full py-10 bg-gray-50">
      <div className="p-6 bg-white rounded-lg shadow-xl max-w-md w-full border-t-4 border-[#D4A66A]">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Register for an Account</h2>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div><label className="block text-gray-700 text-sm font-medium mb-2">Email Address</label>
            <input type="email" className={input} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="your.email@example.com" required /></div>
          <div><label className="block text-gray-700 text-sm font-medium mb-2">Password</label>
            <input type="password" className={input} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Minimum 6 characters" required /></div>
          <div><label className="block text-gray-700 text-sm font-medium mb-2">Confirm Password</label>
            <input type="password" className={input} value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Re-enter your password" required /></div>
          {error && <p className="text-red-600 text-sm font-medium">{error}</p>}
          {success && <p className="text-[#17603B] text-sm font-medium">{success} <Link to="/sign-in" className="underline">Sign in</Link></p>}
          <button type="submit" disabled={loading}
            className="w-full px-6 py-3 bg-[#1F7A4D] text-white font-semibold rounded-xl shadow-md hover:bg-[#17603B] transition disabled:opacity-50">
            {loading ? 'Registering...' : 'Register'}
          </button>
        </form>
        <div className="text-center"><Link to="/" className="mt-6 inline-block text-[#6F2870] hover:underline text-sm">Back to Home</Link></div>
      </div>
    </div>
  );
}
