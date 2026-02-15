'use client';

import type { User } from '@/lib/types';
import {
  createContext,
  useState,
  useContext,
  useMemo,
  type ReactNode,
} from 'react';

type UserWithoutPassword = Omit<User, 'passwordHash' | 'preferences'>;

interface AuthContextType {
  user: UserWithoutPassword | null;
  isAuthenticated: boolean;
  login: (userData: UserWithoutPassword) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserWithoutPassword | null>(null);

  const login = (userData: UserWithoutPassword) => {
    setUser(userData);
  };

  const logout = () => {
    setUser(null);
  };

  const isAuthenticated = !!user;

  const value = useMemo(
    () => ({
      user,
      isAuthenticated,
      login,
      logout,
    }),
    [user, isAuthenticated]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
