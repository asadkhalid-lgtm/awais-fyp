import { createContext, useContext, useEffect, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [loggedInUser, setLoggedInUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('loggedInUser')); } catch { return null; }
  });
  useEffect(() => {
    if (loggedInUser) localStorage.setItem('loggedInUser', JSON.stringify(loggedInUser));
    else { localStorage.removeItem('loggedInUser'); localStorage.removeItem('token'); }
  }, [loggedInUser]);

  const signIn = (token, user) => { localStorage.setItem('token', token); setLoggedInUser(user); };
  const signOut = () => setLoggedInUser(null);
  return <AuthContext.Provider value={{ loggedInUser, setLoggedInUser, signIn, signOut }}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
