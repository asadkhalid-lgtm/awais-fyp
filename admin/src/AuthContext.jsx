import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(() => { try { return JSON.parse(localStorage.getItem('admin')); } catch { return null; } });
  const signIn = (token, user) => { localStorage.setItem('token', token); localStorage.setItem('admin', JSON.stringify(user)); setAdmin(user); };
  const signOut = () => { localStorage.removeItem('token'); localStorage.removeItem('admin'); setAdmin(null); };
  return <AuthContext.Provider value={{ admin, signIn, signOut }}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
