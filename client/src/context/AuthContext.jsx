import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import api from '../api/client';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('foodlink_token');
    if (!token) {
      setLoading(false);
      return;
    }

    api.get('/auth/me')
      .then(response => setUser(response.data.data.user))
      .catch(() => {
        localStorage.removeItem('foodlink_token');
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);

  async function login(credentials) {
    const response = await api.post('/auth/login', credentials);
    localStorage.setItem('foodlink_token', response.data.data.token);
    setUser(response.data.data.user);
    return response.data.data.user;
  }

  async function register(details) {
    const response = await api.post('/auth/register', details);
    localStorage.setItem('foodlink_token', response.data.data.token);
    setUser(response.data.data.user);
    return response.data.data.user;
  }

  function logout() {
    localStorage.removeItem('foodlink_token');
    setUser(null);
  }

  const value = useMemo(() => ({ user, loading, login, register, logout }), [user, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider.');
  return context;
}
