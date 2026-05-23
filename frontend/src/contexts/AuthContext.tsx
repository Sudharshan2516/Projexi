import React, { createContext, useContext, useEffect, useState } from 'react';
import { IProfile, UserRole } from '../models/Profile';
import {
  createProfile,
  authenticateUser,
  getCurrentUser,
  updateProfile as updateProfileDB,
  removeToken,
  createEntrepreneurProfile,
  createInvestorProfile,
  createDealerProfile,
} from '../lib/db';

interface AuthContextType {
  user: any;
  profile: any;
  loading: boolean;
  signUp: (email: string, password: string, fullName: string, role: UserRole) => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  updateProfile: (updates: any) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState<string | null>(null);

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

  const signUp = async (email: string, password: string, fullName: string, role: UserRole) => {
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

  const signIn = async (email: string, password: string) => {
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

  const updateProfile = async (updates: any) => {
    if (!user || !token) return;

    const { profile: updated } = await authApi.updateProfile(token, updates);
    if (updated) {
      setUser(updated);
      setProfile(updated);
    }
  };

  return (
    <AuthContext.Provider value={{ user, profile, loading, signUp, signIn, signOut, updateProfile }}>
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
