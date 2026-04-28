/**
 * Family Members Service
 * 
 * Type-safe CRUD operations for the family_members table.
 * Wraps the generic data service with specific types and user-scoping.
 */

import { getAll, getById, createRecord, updateRecord, deleteRecord } from './genericDataService';
import { supabase } from './supabaseClient';
import type { Database } from '@/integrations/supabase/types';

export type FamilyMember = Database['public']['Tables']['family_members']['Row'];
export type FamilyMemberInsert = Database['public']['Tables']['family_members']['Insert'];
export type FamilyMemberUpdate = Database['public']['Tables']['family_members']['Update'];

/**
 * Get all family members for the current user
 */
export const getFamilyMembers = async () => {
  const user = await supabase.auth.getUser();
  if (!user.data.user) throw new Error('Not authenticated');

  return getAll<FamilyMember>('family_members', {
    filters: [{ column: 'user_id', value: user.data.user.id }],
    sort: { column: 'created_at', ascending: false },
  });
};

/**
 * Get a single family member by ID
 */
export const getFamilyMemberById = async (id: string) => {
  return getById<FamilyMember>('family_members', id);
};

/**
 * Create a new family member
 */
export const createFamilyMember = async (data: Omit<FamilyMemberInsert, 'user_id'>) => {
  const user = await supabase.auth.getUser();
  if (!user.data.user) throw new Error('Not authenticated');

  return createRecord<FamilyMember>('family_members', {
    ...data,
    user_id: user.data.user.id,
  });
};

/**
 * Update a family member
 */
export const updateFamilyMember = async (id: string, data: FamilyMemberUpdate) => {
  return updateRecord<FamilyMember>('family_members', id, data);
};

/**
 * Delete a family member
 */
export const deleteFamilyMember = async (id: string) => {
  return deleteRecord('family_members', id);
};
