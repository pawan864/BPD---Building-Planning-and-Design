import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext();

export const demoCredentials = {
  ADMIN: { email: 'admin@bpd.com', password: 'password123', label: 'Admin (Er. Vikramaditya Rao)' },
  ARCHITECT: { email: 'architect@bpd.com', password: 'password123', label: 'Architect (Ar. Priya Sundaram)' },
  CIVIL_ENGINEER: { email: 'civil@bpd.com', password: 'password123', label: 'Civil Engineer (Er. Aman Verma)' },
  STRUCTURAL_ENGINEER: { email: 'structural@bpd.com', password: 'password123', label: 'Structural Engineer (Er. Rajesh Sharma)' },
  APPROVER: { email: 'approver@bpd.com', password: 'password123', label: 'Municipal Approver (Er. Ananya Deshmukh)' },
  CLIENT: { email: 'client@bpd.com', password: 'password123', label: 'Client (Siddharth Malhotra)' },
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('bpd_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [token, setToken] = useState(() => localStorage.getItem('bpd_token') || null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      if (token) {
        try {
          const res = await api.get('/auth/me');
          setUser(res.user);
          localStorage.setItem('bpd_user', JSON.stringify(res.user));
        } catch (err) {
          console.warn('Session verification failed, logging out:', err.message);
          logout();
        }
      }
      setLoading(false);
    };
    checkAuth();
  }, [token]);

  const login = async (email, password) => {
    setLoading(true);
    try {
      const res = await api.post('/auth/login', { email, password });
      setToken(res.token);
      setUser(res.user);
      localStorage.setItem('bpd_token', res.token);
      localStorage.setItem('bpd_user', JSON.stringify(res.user));
      setLoading(false);
      return res;
    } catch (err) {
      setLoading(false);
      throw err;
    }
  };

  const register = async (userData) => {
    setLoading(true);
    try {
      const res = await api.post('/auth/register', userData);
      setToken(res.token);
      setUser(res.user);
      localStorage.setItem('bpd_token', res.token);
      localStorage.setItem('bpd_user', JSON.stringify(res.user));
      setLoading(false);
      return res;
    } catch (err) {
      setLoading(false);
      throw err;
    }
  };

  const switchDemoRole = async (roleKey) => {
    const creds = demoCredentials[roleKey];
    if (creds) {
      return await login(creds.email, creds.password);
    }
  };

  const updateProfile = async (updates) => {
    const res = await api.put('/auth/profile', updates);
    setUser(res.user);
    localStorage.setItem('bpd_user', JSON.stringify(res.user));
    return res;
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('bpd_token');
    localStorage.removeItem('bpd_user');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!token && !!user,
        loading,
        login,
        register,
        switchDemoRole,
        updateProfile,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
