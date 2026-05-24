import React, { createContext, useContext, useEffect, useState } from 'react';
import { authApi } from '../lib/api';

const AuthContext = createContext(undefined);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState(null);

  useEffect(() => {
    loadCurrentUser();
  }, []);

  const loadCurrentUser = async () => {
    try {
      const storedToken = localStorage.getItem('token');
      if (storedToken) {
        setToken(storedToken);
        const { user: currentUser } = await authApi.getCurrentUser(storedToken);
        if (currentUser) {
          setUser(currentUser);
          setProfile(currentUser);
        }
      }
    } catch (error) {
      console.error('Error loading current user:', error);
      localStorage.removeItem('token');
    } finally {
      setLoading(false);
    }
  };

  const signUp = async (email, password, fullName, role) => {
    const { profile: newProfile, token: newToken } = await authApi.signUp({
      email,
      password,
      full_name: fullName,
      role,
    });
    
    localStorage.setItem('token', newToken);
    setToken(newToken);
    setUser(newProfile);
    setProfile(newProfile);
  };

  const signIn = async (email, password) => {
    const { profile: userProfile, token: newToken } = await authApi.signIn(email, password);
    
    localStorage.setItem('token', newToken);
    setToken(newToken);
    setUser(userProfile);
    setProfile(userProfile);
  };

  const signOut = async () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
    setProfile(null);
  };

  const updateProfile = async (updates) => {
    if (!user || !token) return;

    const { profile: updated } = await authApi.updateProfile(token, updates);
    if (updated) {
      setUser(updated);
      setProfile(updated);
    }
  };

  return (
    <AuthContext.Provider value={{ user, profile, token, loading, signUp, signIn, signOut, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
