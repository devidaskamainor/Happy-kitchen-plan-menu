/**
 * useAuth Hook
 * 
 * Provides authentication state and methods to components.
 * Integrates Supabase Auth with React Query for state management.
 */

import { useState, useEffect, createContext, useContext } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import * as authService from '@backend/services/services/authService';
import type { User, Session } from '@supabase/supabase-js';

interface AuthContextType {
  user: User | null;
  session: Session | null;
  profile: any | null;
  loading: boolean;
  signup: (data: { email: string; password: string; fullName?: string }) => Promise<void>;
  login: (data: { email: string; password: string }) => Promise<void>;
  logout: () => Promise<void>;
  updateProfile: (data: { full_name?: string; avatar_url?: string }) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Custom hook to fetch current user with profile
const useCurrentUser = () => {
  return useQuery({
    queryKey: ['currentUser'],
    queryFn: authService.getUserWithProfile,
    staleTime: 1000 * 60 * 5, // 5 minutes
    retry: 1,
  });
};

// Provider component
export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const queryClient = useQueryClient();
  const [loading, setLoading] = useState(true);

  const { data: userData } = useCurrentUser();

  // Signup mutation
  const signupMutation = useMutation({
    mutationFn: authService.signup,
    onSuccess: (data) => {
      if (data.user) {
        queryClient.invalidateQueries({ queryKey: ['currentUser'] });
      }
    },
  });

  // Login mutation
  const loginMutation = useMutation({
    mutationFn: authService.login,
    onSuccess: (data) => {
      if (data.user) {
        queryClient.invalidateQueries({ queryKey: ['currentUser'] });
      }
    },
  });

  // Logout mutation
  const logoutMutation = useMutation({
    mutationFn: authService.logout,
    onSuccess: () => {
      queryClient.clear();
    },
  });

  // Update profile mutation
  const updateProfileMutation = useMutation({
    mutationFn: authService.updateProfile,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUser'] });
    },
  });

  // Listen to auth state changes
  useEffect(() => {
    const unsubscribe = authService.onAuthStateChange((_event, session) => {
      console.log('🔄 Auth state changed, invalidating queries');
      queryClient.invalidateQueries({ queryKey: ['currentUser'] });
      setLoading(false);
    });

    return () => unsubscribe();
  }, [queryClient]);

  // Wrapper functions
  const signup = async (data: { email: string; password: string; fullName?: string }) => {
    const result = await signupMutation.mutateAsync(data);
    if (result.error) throw result.error;
  };

  const login = async (data: { email: string; password: string }) => {
    const result = await loginMutation.mutateAsync(data);
    if (result.error) throw result.error;
  };

  const logout = async () => {
    const result = await logoutMutation.mutateAsync();
    if (result.error) throw result.error;
  };

  const updateProfile = async (data: { full_name?: string; avatar_url?: string }) => {
    const result = await updateProfileMutation.mutateAsync(data);
    if (result.error) throw result.error;
  };

  const value: AuthContextType = {
    user: userData?.user || null,
    session: userData?.user ? null : null, // Session is managed by Supabase
    profile: userData?.profile || null,
    loading,
    signup,
    login,
    logout,
    updateProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
