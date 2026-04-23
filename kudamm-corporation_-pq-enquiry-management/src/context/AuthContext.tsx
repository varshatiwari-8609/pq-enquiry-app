
import React, { createContext, useContext, useEffect, useState } from 'react';
import { User } from '../types';
import { engineerService } from '../services/engineerService';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signInWithEmail: (email: string, pass: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing session in localStorage
    const savedUser = localStorage.getItem('pq_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const signInWithEmail = async (email: string, pass: string) => {
    // Check against persistent engineers
    const engineers = engineerService.getEngineers();
    const foundUser = engineers.find(u => u.email === email && u.password === pass);
    
    if (foundUser) {
      setUser(foundUser);
      localStorage.setItem('pq_user', JSON.stringify(foundUser));
    } else {
      throw new Error('Invalid email or password');
    }
  };

  const logout = async () => {
    setUser(null);
    localStorage.removeItem('pq_user');
  };

  return (
    <AuthContext.Provider value={{ user, loading, signInWithEmail, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
