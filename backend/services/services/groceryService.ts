/**
 * Grocery Items Service
 * 
 * Type-safe CRUD operations for the grocery_items table.
 * Supports filtering by category, purchased status, and bulk operations.
 */

import { getAll, getById, createRecord, updateRecord, deleteRecord, bulkCreate } from './genericDataService';
import { supabase } from './supabaseClient';
import type { Database } from '@/integrations/supabase/types';

export type GroceryItem = Database['public']['Tables']['grocery_items']['Row'];
export type GroceryItemInsert = Database['public']['Tables']['grocery_items']['Insert'];
export type GroceryItemUpdate = Database['public']['Tables']['grocery_items']['Update'];

export interface GroceryItemFilters {
  category?: string;
  isPurchased?: boolean;
}

/**
 * Get all grocery items for the current user with optional filters
 */
export const getGroceryItems = async (filters?: GroceryItemFilters) => {
  const user = await supabase.auth.getUser();
  if (!user.data.user) throw new Error('Not authenticated');

  const queryFilters: any[] = [{ column: 'user_id', value: user.data.user.id }];

  if (filters?.category !== undefined) {
    queryFilters.push({ column: 'category', value: filters.category });
  }

  if (filters?.isPurchased !== undefined) {
    queryFilters.push({ column: 'is_purchased', value: filters.isPurchased });
  }

  return getAll<GroceryItem>('grocery_items', {
    filters: queryFilters,
    sort: { column: 'category', ascending: true },
  });
};

/**
 * Get a single grocery item by ID
 */
export const getGroceryItemById = async (id: string) => {
  return getById<GroceryItem>('grocery_items', id);
};

/**
 * Create a new grocery item
 */
export const createGroceryItem = async (data: Omit<GroceryItemInsert, 'user_id'>) => {
  const user = await supabase.auth.getUser();
  if (!user.data.user) throw new Error('Not authenticated');

  return createRecord<GroceryItem>('grocery_items', {
    ...data,
    user_id: user.data.user.id,
  });
};

/**
 * Update a grocery item
 */
export const updateGroceryItem = async (id: string, data: GroceryItemUpdate) => {
  return updateRecord<GroceryItem>('grocery_items', id, data);
};

/**
 * Delete a grocery item
 */
export const deleteGroceryItem = async (id: string) => {
  return deleteRecord('grocery_items', id);
};

/**
 * Mark multiple items as purchased or unpurchased
 */
export const bulkUpdatePurchased = async (ids: string[], isPurchased: boolean) => {
  const updates = ids.map(id => ({
    id,
    is_purchased: isPurchased,
    updated_at: new Date().toISOString(),
  }));

  const user = await supabase.auth.getUser();
  if (!user.data.user) throw new Error('Not authenticated');

  // Update each item individually (could be optimized with RPC function)
  const results = await Promise.all(
    updates.map(update => updateRecord<GroceryItem>('grocery_items', update.id, {
      is_purchased: update.is_purchased,
    }))
  );

  return results;
};

/**
 * Generate grocery items from meal plans
 * This extracts unique ingredients from meal plans and creates grocery items
 */
export const generateGroceryFromMealPlans = async (mealPlans: Array<{
  ingredients?: string[] | null;
  id?: string;
}>) => {
  const user = await supabase.auth.getUser();
  if (!user.data.user) throw new Error('Not authenticated');

  // Extract unique ingredients
  const ingredientCount: Record<string, { count: number; mealPlanId?: string }> = {};

  mealPlans.forEach(plan => {
    if (plan.ingredients) {
      plan.ingredients.forEach(ingredient => {
        if (!ingredientCount[ingredient]) {
          ingredientCount[ingredient] = { count: 0, mealPlanId: plan.id };
        }
        ingredientCount[ingredient].count += 1;
      });
    }
  });

  // Simple category mapping (can be enhanced)
  const categoryMap: Record<string, string> = {
    'Greek yogurt': 'Dairy',
    'Feta': 'Dairy',
    'Eggs': 'Dairy',
    'Chicken breast': 'Meat & Fish',
    'Salmon': 'Meat & Fish',
    'Tofu': 'Meat & Fish',
    'Quinoa': 'Pantry',
    'Chickpeas': 'Pantry',
    'Lentils': 'Pantry',
    'Rice': 'Pantry',
    'Oats': 'Pantry',
  };

  // Create grocery items
  const groceryItems = Object.entries(ingredientCount).map(([name, data]) => ({
    name,
    category: categoryMap[name] || 'Other',
    quantity: data.count,
    meal_plan_id: data.mealPlanId,
    is_purchased: false,
  }));

  return bulkCreate<GroceryItem>('grocery_items', groceryItems.map(item => ({
    ...item,
    user_id: user.data.user!.id,
  })));
};

/**
 * Get grocery items grouped by category
 */
export const getGroceryItemsByCategory = async () => {
  const { data: items, error } = await getGroceryItems();

  if (error || !items) {
    return { data: null, error };
  }

  const grouped = items.reduce((acc, item) => {
    const category = item.category || 'Other';
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(item);
    return acc;
  }, {} as Record<string, GroceryItem[]>);

  return { data: grouped, error: null };
};
