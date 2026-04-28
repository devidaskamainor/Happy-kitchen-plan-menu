/**
 * Authentication Service
 * 
 * Handles all Supabase Auth operations including:
 * - Email/password signup and login
 * - Session management
 * - Profile management
 * - Auth state listeners
 */

import { supabase } from './supabaseClient';
import type { User, Session } from '@supabase/supabase-js';

export interface SignupData {
  email: string;
  password: string;
  fullName?: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface AuthResult {
  user: User | null;
  session: Session | null;
  error: Error | null;
}

/**
 * Sign up a new user with email and password
 * Creates a user in auth.users and automatically creates a profile via trigger
 */
export const signup = async ({ email, password, fullName }: SignupData): Promise<AuthResult> => {
  try {
    console.log('🔐 [AuthService] Signing up user:', email);
    
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName || email.split('@')[0],
        },
        emailRedirectTo: `${window.location.origin}/dashboard`,
      },
    });

    if (error) {
      console.error('❌ [AuthService] Signup error:', error.message);
      return { user: null, session: null, error };
    }

    console.log('✅ [AuthService] Signup successful:', data.user?.email);
    return { user: data.user, session: data.session, error: null };
  } catch (err) {
    console.error('❌ [AuthService] Signup exception:', err);
    return { user: null, session: null, error: err as Error };
  }
};

/**
 * Log in an existing user with email and password
 */
export const login = async ({ email, password }: LoginData): Promise<AuthResult> => {
  try {
    console.log('🔐 [AuthService] Logging in user:', email);
    
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      console.error('❌ [AuthService] Login error:', error.message);
      return { user: null, session: null, error };
    }

    console.log('✅ [AuthService] Login successful:', data.user?.email);
    return { user: data.user, session: data.session, error: null };
  } catch (err) {
    console.error('❌ [AuthService] Login exception:', err);
    return { user: null, session: null, error: err as Error };
  }
};

/**
 * Log out the current user
 */
export const logout = async (): Promise<{ error: Error | null }> => {
  try {
    console.log('🔐 [AuthService] Logging out user');
    
    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error('❌ [AuthService] Logout error:', error.message);
      return { error };
    }

    console.log('✅ [AuthService] Logout successful');
    return { error: null };
  } catch (err) {
    console.error('❌ [AuthService] Logout exception:', err);
    return { error: err as Error };
  }
};

/**
 * Get the current session
 */
export const getSession = async (): Promise<Session | null> => {
  try {
    const { data: { session } } = await supabase.auth.getSession();
    return session;
  } catch (err) {
    console.error('❌ [AuthService] Get session error:', err);
    return null;
  }
};

/**
 * Get the current user
 */
export const getUser = async (): Promise<User | null> => {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    return user;
  } catch (err) {
    console.error('❌ [AuthService] Get user error:', err);
    return null;
  }
};

/**
 * Get the current user with their profile data
 */
export const getUserWithProfile = async () => {
  try {
    const user = await getUser();
    
    if (!user) {
      return { user: null, profile: null };
    }

    const { data: profile, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single();

    if (error) {
      console.error('❌ [AuthService] Get profile error:', error.message);
      return { user, profile: null };
    }

    return { user, profile };
  } catch (err) {
    console.error('❌ [AuthService] Get user with profile exception:', err);
    return { user: null, profile: null };
  }
};

/**
 * Update user profile
 */
export const updateProfile = async (updates: {
  full_name?: string;
  avatar_url?: string;
}) => {
  try {
    const user = await getUser();
    
    if (!user) {
      throw new Error('No authenticated user');
    }

    console.log('✏️ [AuthService] Updating profile for user:', user.id);

    const { data, error } = await supabase
      .from('profiles')
      .update({
        ...updates,
        updated_at: new Date().toISOString(),
      })
      .eq('id', user.id)
      .select()
      .single();

    if (error) {
      console.error('❌ [AuthService] Update profile error:', error.message);
      return { data: null, error };
    }

    console.log('✅ [AuthService] Profile updated successfully');
    return { data, error: null };
  } catch (err) {
    console.error('❌ [AuthService] Update profile exception:', err);
    return { data: null, error: err as Error };
  }
};

/**
 * Reset password (sends password reset email)
 */
export const resetPassword = async (email: string): Promise<{ error: Error | null }> => {
  try {
    console.log('🔐 [AuthService] Sending password reset email to:', email);
    
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth?mode=reset`,
    });

    if (error) {
      console.error('❌ [AuthService] Reset password error:', error.message);
      return { error };
    }

    console.log('✅ [AuthService] Password reset email sent');
    return { error: null };
  } catch (err) {
    console.error('❌ [AuthService] Reset password exception:', err);
    return { error: err as Error };
  }
};

/**
 * Update password for authenticated user
 */
export const updatePassword = async (newPassword: string): Promise<{ error: Error | null }> => {
  try {
    console.log('🔐 [AuthService] Updating password');
    
    const { error } = await supabase.auth.updateUser({
      password: newPassword,
    });

    if (error) {
      console.error('❌ [AuthService] Update password error:', error.message);
      return { error };
    }

    console.log('✅ [AuthService] Password updated successfully');
    return { error: null };
  } catch (err) {
    console.error('❌ [AuthService] Update password exception:', err);
    return { error: err as Error };
  }
};

/**
 * Subscribe to auth state changes
 * Returns an unsubscribe function
 */
export const onAuthStateChange = (
  callback: (event: string, session: Session | null) => void
) => {
  const {
    data: { subscription },
  } = supabase.auth.onAuthStateChange((event, session) => {
    console.log('🔔 [AuthService] Auth state changed:', event);
    callback(event, session);
  });

  return () => {
    subscription.unsubscribe();
  };
};
