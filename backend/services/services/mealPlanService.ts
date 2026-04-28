/**
 * Meal Plans Service
 * 
 * Type-safe CRUD operations for the meal_plans table.
 * Supports filtering by day, meal type, and week.
 */

import { getAll, getById, createRecord, updateRecord, deleteRecord, bulkCreate, bulkDelete } from './genericDataService';
import { supabase } from './supabaseClient';
import type { Database } from '@/integrations/supabase/types';
import type { Json } from '@/integrations/supabase/types';

export type MealPlan = Database['public']['Tables']['meal_plans']['Row'];
export type MealPlanInsert = Database['public']['Tables']['meal_plans']['Insert'];
export type MealPlanUpdate = Database['public']['Tables']['meal_plans']['Update'];

export interface MealPlanFilters {
  dayOfWeek?: string;
  mealType?: string;
}

/**
 * Get all meal plans for the current user with optional filters
 */
export const getMealPlans = async (filters?: MealPlanFilters) => {
  const user = await supabase.auth.getUser();
  if (!user.data.user) throw new Error('Not authenticated');

  const queryFilters: any[] = [{ column: 'user_id', value: user.data.user.id }];

  if (filters?.dayOfWeek) {
    queryFilters.push({ column: 'day_of_week', value: filters.dayOfWeek });
  }

  if (filters?.mealType) {
    queryFilters.push({ column: 'meal_type', value: filters.mealType });
  }

  return getAll<MealPlan>('meal_plans', {
    filters: queryFilters,
    sort: { column: 'day_of_week', ascending: true },
  });
};

/**
 * Get a single meal plan by ID
 */
export const getMealPlanById = async (id: string) => {
  return getById<MealPlan>('meal_plans', id);
};

/**
 * Create a new meal plan
 */
export const createMealPlan = async (data: Omit<MealPlanInsert, 'user_id'>) => {
  const user = await supabase.auth.getUser();
  if (!user.data.user) throw new Error('Not authenticated');

  return createRecord<MealPlan>('meal_plans', {
    ...data,
    user_id: user.data.user.id,
  });
};

/**
 * Update a meal plan
 */
export const updateMealPlan = async (id: string, data: MealPlanUpdate) => {
  return updateRecord<MealPlan>('meal_plans', id, data);
};

/**
 * Delete a meal plan
 */
export const deleteMealPlan = async (id: string) => {
  return deleteRecord('meal_plans', id);
};

/**
 * Bulk create meal plans (useful for generating weekly plans)
 */
export const bulkCreateMealPlans = async (records: Omit<MealPlanInsert, 'user_id'>[]) => {
  const user = await supabase.auth.getUser();
  if (!user.data.user) throw new Error('Not authenticated');

  const recordsWithUserId = records.map(record => ({
    ...record,
    user_id: user.data.user!.id,
  }));

  return bulkCreate<MealPlan>('meal_plans', recordsWithUserId);
};

/**
 * Delete all meal plans for a user
 */
export const deleteAllMealPlans = async () => {
  const user = await supabase.auth.getUser();
  if (!user.data.user) throw new Error('Not authenticated');

  const { data: plans, error } = await getAll<MealPlan>('meal_plans', {
    filters: [{ column: 'user_id', value: user.data.user.id }],
  });

  if (error || !plans) {
    return { data: null, error };
  }

  const ids = plans.map(plan => plan.id);
  return bulkDelete('meal_plans', ids);
};

/**
 * Get meal plans grouped by day of week
 */
export const getMealPlansByWeek = async () => {
  const { data: allPlans, error } = await getMealPlans();

  if (error || !allPlans) {
    return { data: null, error };
  }

  const grouped = allPlans.reduce((acc, plan) => {
    if (!acc[plan.day_of_week]) {
      acc[plan.day_of_week] = [];
    }
    acc[plan.day_of_week].push(plan);
    return acc;
  }, {} as Record<string, MealPlan[]>);

  return { data: grouped, error: null };
};
