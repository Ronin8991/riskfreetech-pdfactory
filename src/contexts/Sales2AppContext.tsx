'use client';

import React, { createContext, useContext, useEffect, useState, useCallback, ReactNode } from 'react';
import { sales2AppAPI, Sales2AppUser } from '@/lib/sales2app';

interface Sales2AppContextType {
  isAuthenticated: boolean;
  user: Sales2AppUser | null;
  isLoading: boolean;
  error: string | null;
  sessionTimeRemaining: string;
  login: () => Promise<boolean>;
  logout: () => Promise<void>;
  refreshUserData: () => Promise<void>;
}

const Sales2AppContext = createContext<Sales2AppContextType | undefined>(undefined);

export function useSales2App() {
  const context = useContext(Sales2AppContext);
  if (context === undefined) {
    throw new Error('useSales2App must be used within a Sales2AppProvider');
  }
  return context;
}

interface Sales2AppProviderProps {
  children: ReactNode;
}

export function Sales2AppProvider({ children }: Sales2AppProviderProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<Sales2AppUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [sessionTimeRemaining, setSessionTimeRemaining] = useState('0m');

  const refreshUserData = useCallback(async () => {
    try {
      const userData = await sales2AppAPI.getUserDetails();
      setUser(userData);
      setError(null);
    } catch (err) {
      console.error('Error fetching user data:', err);
      setError('Failed to fetch user data');
    }
  }, []);

  const checkAuthStatus = useCallback(async () => {
    setIsLoading(true);
    try {
      if (sales2AppAPI.isSessionValid()) {
        setIsAuthenticated(true);
        setSessionTimeRemaining(sales2AppAPI.getSessionTimeRemainingFormatted());
        await refreshUserData();
      } else {
        setIsAuthenticated(false);
        setUser(null);
      }
    } catch (err) {
      console.error('Error checking auth status:', err);
      setError('Failed to check authentication status');
    } finally {
      setIsLoading(false);
    }
  }, [refreshUserData]);

  // Check authentication status on mount
  useEffect(() => {
    checkAuthStatus();
  }, [checkAuthStatus]);

  // Update session time remaining every minute
  useEffect(() => {
    const interval = setInterval(() => {
      setSessionTimeRemaining(sales2AppAPI.getSessionTimeRemainingFormatted());
      
      // Auto-logout if session expired
      if (!sales2AppAPI.isSessionValid() && isAuthenticated) {
        handleLogout();
      }
    }, 60000); // Update every minute

    return () => clearInterval(interval);
  }, [isAuthenticated]);

  const handleLogin = async (): Promise<boolean> => {
    setIsLoading(true);
    setError(null);
    
    try {
      const success = await sales2AppAPI.login();
      if (success) {
        setIsAuthenticated(true);
        setSessionTimeRemaining(sales2AppAPI.getSessionTimeRemainingFormatted());
        await refreshUserData();
        return true;
      } else {
        setError('Login failed');
        return false;
      }
    } catch (err) {
      console.error('Login error:', err);
      setError('Login failed');
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = async () => {
    setIsLoading(true);
    try {
      await sales2AppAPI.logout();
      setIsAuthenticated(false);
      setUser(null);
      setSessionTimeRemaining('0m');
      setError(null);
    } catch (err) {
      console.error('Logout error:', err);
      setError('Logout failed');
    } finally {
      setIsLoading(false);
    }
  };

  const value: Sales2AppContextType = {
    isAuthenticated,
    user,
    isLoading,
    error,
    sessionTimeRemaining,
    login: handleLogin,
    logout: handleLogout,
    refreshUserData,
  };

  return (
    <Sales2AppContext.Provider value={value}>
      {children}
    </Sales2AppContext.Provider>
  );
} 