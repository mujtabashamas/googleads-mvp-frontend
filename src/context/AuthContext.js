'use client'
import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { BASE_URL } from '@/config';
import { setupSessionTimeout } from '@/utils/sessionTimeout';
import { useRouter } from 'next/navigation';

// Create the AuthContext
const AuthContext = createContext();

// Custom hook to use the AuthContext
export const useAuth = () => useContext(AuthContext);

// AuthProvider component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  // console.log('user', user)

  const checkToken = async () => {
    try {
      const response = await fetch(`${BASE_URL}/auth/me`, {
        method: 'GET',
        credentials: 'include',
      });
      if (response.ok) {
        const responseData = await response.json();
        // console.log(responseData);
        setUser(responseData.data.user);
      }
    } catch (error) {
      console.error('Token validation error:', error);
      await clearUserSession();
    }
  }

  const refreshUser = useCallback(async () => {
    const response = await fetch(`${BASE_URL}/auth/me`, {
      method: 'GET',
      credentials: 'include',
    });
    if (response.ok) {
      const responseData = await response.json();
      // console.log(responseData);
      setUser(responseData.data.user);
    }
  }, []);

  const clearUserSession = useCallback(async () => {
    try {
      // Call logout API
      // await fetch(`/api/logout`, {
      //   method: 'POST',
      // });

      // Clear local state
      setUser(null);
      // router.push('/login');
    } catch (error) {
      console.error('Logout error:', error);
      // Still clear local state even if API call fails
      setUser(null);
      // router.push('/login');
    }
  }, [router]);

  useEffect(() => {
    const validateToken = async () => {
      try {
        const response = await fetch(`${BASE_URL}/auth/me`, {
          method: 'GET',
          credentials: 'include',
        });

        if (response.ok) {
          const responseData = await response.json();
          // console.log(responseData);
          if (responseData.data) {
            setUser(responseData.data.user);
          }
        } else {
          await clearUserSession();
        }
      } catch (error) {
        console.error('Token validation error:', error);
        await clearUserSession();
      } finally {
        setLoading(false);
      }
    };

    // if (user) {
    validateToken();
    // }
  }, [clearUserSession]);

  // Setup session timeout when user is logged in
  useEffect(() => {
    if (user) {
      const cleanup = setupSessionTimeout(router, clearUserSession);
      return () => cleanup();
    }
  }, [user, router, clearUserSession]);

  // Value to provide to the context
  const value = {
    user,
    setUser,
    loading,
    checkToken,
    clearUserSession,
    refreshUser// Export clearUserSession for manual logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};