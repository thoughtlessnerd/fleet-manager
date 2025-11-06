import React, { createContext, useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { fetchAuthUser } from '@/api/auth.js';
import useTokenFromURL from '@/hooks/useTokenFromURL.js';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const checkingForTokenInURL = useTokenFromURL();

  const signOut = useCallback(() => {
    setCurrentUser(null);
    setLoading(false);
    localStorage.removeItem('auth_token');
  });

  const initializeAuth = async () => {
    const token = localStorage.getItem('auth_token');

    if (token) {
      axios.defaults.headers.common.Authorization = `Bearer ${token}`;
      axios.defaults.baseURL = import.meta.env.VITE_API;

      if (!currentUser) {
        setLoading(true);
        try {
          const user = await fetchAuthUser();

          setCurrentUser(user);
        } catch (error) {
          setCurrentUser(null);
        }
      }
    }

    setLoading(false);
  };

  useEffect(() => {
    if (!checkingForTokenInURL) {
      initializeAuth();
    }
  }, [checkingForTokenInURL]);

  return (
    <AuthContext.Provider value={{ loading, currentUser, initializeAuth, signOut }}>{children}</AuthContext.Provider>
  );
}

export const useAuth = () => React.useContext(AuthContext);
