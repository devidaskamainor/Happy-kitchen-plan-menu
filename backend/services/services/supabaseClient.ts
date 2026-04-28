/**
 * Supabase Client Configuration
 * 
 * This module initializes the Supabase client with proper error handling
 * and logging for development and production environments.
 */

import { createClient } from '@supabase/supabase-js';
import type { Database } from '@/integrations/supabase/types';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

// Validate environment variables
if (!supabaseUrl) {
  console.error('❌ Missing VITE_SUPABASE_URL environment variable');
  console.error('Please check your .env file and ensure VITE_SUPABASE_URL is set');
}

if (!supabaseAnonKey) {
  console.error('❌ Missing VITE_SUPABASE_PUBLISHABLE_KEY environment variable');
  console.error('Please check your .env file and ensure VITE_SUPABASE_PUBLISHABLE_KEY is set');
}

/**
 * Supabase client instance
 * 
 * Usage:
 * import { supabase } from '@/services/supabaseClient';
 * 
 * // Example query
 * const { data, error } = await supabase
 *   .from('family_members')
 *   .select('*')
 *   .eq('user_id', userId);
 */
export const supabase = createClient<Database>(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseAnonKey || 'placeholder-key',
  {
    auth: {
      storage: localStorage,
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
    },
    global: {
      headers: {
        'X-Client-Info': 'happy-kitchen-plan',
      },
    },
    db: {
      schema: 'public',
    },
  }
);

/**
 * Test the Supabase connection
 * Call this function on app startup to verify connectivity
 */
export const testConnection = async (): Promise<boolean> => {
  try {
    const { error } = await supabase.from('profiles').select('count', { count: 'exact', head: true });
    
    if (error) {
      console.error('❌ Supabase connection test failed:', error.message);
      return false;
    }
    
    console.log('✅ Supabase connection successful');
    return true;
  } catch (err) {
    console.error('❌ Supabase connection test error:', err);
    return false;
  }
};

/**
 * Log configuration for debugging (development only)
 */
if (import.meta.env.DEV) {
  console.log('🔧 Supabase Configuration:', {
    url: supabaseUrl ? '✓ Set' : '✗ Missing',
    anonKey: supabaseAnonKey ? '✓ Set' : '✗ Missing',
    projectId: import.meta.env.VITE_SUPABASE_PROJECT_ID || 'Not set',
  });
}

export default supabase;
