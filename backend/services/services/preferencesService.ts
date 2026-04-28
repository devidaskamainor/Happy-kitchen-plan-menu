/**
 * User Preferences Service
 * 
 * Type-safe CRUD operations for the user_preferences table.
 * Each user has only one preferences record (one-to-one relationship).
 */

import { getAll, createRecord, updateRecord } from './genericDataService';
import { supabase } from './supabaseClient';
import type { Database } from '@/integrations/supabase/types';

export type UserPreference = Database['public']['Tables']['user_preferences']['Row'];
export type UserPreferenceInsert = Database['public']['Tables']['user_preferences']['Insert'];
export type UserPreferenceUpdate = Database['public']['Tables']['user_preferences']['Update'];

/**
 * Get user preferences (one per user)
 */
export const getPreferences = async () => {
  const user = await supabase.auth.getUser();
  if (!user.data.user) throw new Error('Not authenticated');

  const { data, error, count } = await getAll<UserPreference>('user_preferences', {
    filters: [{ column: 'user_id', value: user.data.user.id }],
  });

  // Return the first (and only) preference record
  return {
    data: data && data.length > 0 ? data[0] : null,
    error,
    count,
  };
};

/**
 * Save or update user preferences
 * Uses upsert logic: creates if doesn't exist, updates if it does
 */
export const savePreferences = async (data: Omit<UserPreferenceInsert, 'user_id'>) => {
  const user = await supabase.auth.getUser();
  if (!user.data.user) throw new Error('Not authenticated');

  // First, check if preferences exist
  const existing = await getPreferences();

  if (existing.data) {
    // Update existing
    return updateRecord<UserPreference>('user_preferences', existing.data.id, {
      ...data,
      updated_at: new Date().toISOString(),
    });
  } else {
    // Create new
    return createRecord<UserPreference>('user_preferences', {
      ...data,
      user_id: user.data.user.id,
    });
  }
};

/**
 * Update user preferences by ID
 */
export const updatePreferences = async (id: string, data: UserPreferenceUpdate) => {
  return updateRecord<UserPreference>('user_preferences', id, {
    ...data,
    updated_at: new Date().toISOString(),
  });
};

/**
 * Reset preferences to defaults
 */
export const resetPreferences = async () => {
  const user = await supabase.auth.getUser();
  if (!user.data.user) throw new Error('Not authenticated');

  const existing = await getPreferences();

  if (existing.data) {
    return updatePreferences(existing.data.id, {
      dietary_preference: null,
      calorie_target: null,
      avoid_ingredients: [],
      cuisines: [],
      servings: 4,
    });
  }

  return savePreferences({
    dietary_preference: null,
    calorie_target: null,
    avoid_ingredients: [],
    cuisines: [],
    servings: 4,
  });
};
