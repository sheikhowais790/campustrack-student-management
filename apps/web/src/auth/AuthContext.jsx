import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { api } from '../api/client.js';

const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const token = localStorage.getItem('campustrack_token');
    if (!token) { setLoading(false); return; }
    api.get('/auth/me').then(({ data }) => setUser(data.user)).catch(() => {
      localStorage.removeItem('campustrack_token');
    }).finally(() => setLoading(false));
  }, []);
  const value = useMemo(() => ({
    user, loading,
    async signIn(email, password) {
      const { data } = await api.post('/auth/login', { email, password });
      localStorage.setItem('campustrack_token', data.token);
      setUser(data.user);
    },
    signOut() { localStorage.removeItem('campustrack_token'); setUser(null); }
  }), [user, loading]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider.');
  return context;
}
