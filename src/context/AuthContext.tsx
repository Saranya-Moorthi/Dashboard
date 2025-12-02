import React, { createContext, useContext, useState, ReactNode } from 'react';
import axios from 'axios';
import { User } from '../types';

interface AuthContextType {
  isAuthenticated: boolean;
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_REACT_APP_URL}/api/Auth/validateuser`,
        { email, password }
      );

      if (response.status === 200 && response.data) {
        const userData = response.data; // ✅ Directly use response.data

        // Save user info
        localStorage.setItem('hotel_auth', JSON.stringify(userData));
        setUser(userData);
        setIsAuthenticated(true);

        console.log('✅ Logged in user:', userData);
        return true;
      }

      return false;
    } catch (error: any) {
      console.error('❌ Login failed:', error.response?.data || error.message);
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('hotel_auth');
  };

  React.useEffect(() => {
    const storedUser = localStorage.getItem('hotel_auth');
    if (storedUser) {
      const userData = JSON.parse(storedUser);
      setUser(userData);
      setIsAuthenticated(true);
    }
  }, []);

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
