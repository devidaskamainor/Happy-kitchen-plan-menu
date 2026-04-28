/**
 * Generic Data Service
 * 
 * Provides reusable CRUD operations for ANY Supabase table.
 * This service is the foundation for all table-specific services.
 * 
 * Features:
 * - Full CRUD operations (Create, Read, Update, Delete)
 * - Filtering with multiple operators
 * - Pagination support
 * - Sorting
 * - Bulk operations
 * - Error handling and logging
 */

import { supabase } from './supabaseClient';
import type { Database } from '@/integrations/supabase/types';
import type { PostgrestError } from '@supabase/supabase-js';

// ==========================================
// Type Definitions
// ==========================================

export interface FilterOption {
  column: string;
  value: any;
  operator?: 'eq' | 'neq' | 'gt' | 'gte' | 'lt' | 'lte' | 'like' | 'ilike' | 'in';
}

export interface SortOption {
  column: string;
  ascending?: boolean;
}

export interface PaginationOption {
  page: number;
  pageSize: number;
}

export interface QueryOptions {
  filters?: FilterOption[];
  sort?: SortOption;
  pagination?: PaginationOption;
  relations?: string[]; // For JOIN queries
}

export interface QueryResult<T> {
  data: T[] | null;
  error: PostgrestError | null;
  count: number | null;
}

export interface SingleResult<T> {
  data: T | null;
  error: PostgrestError | null;
}

export interface MutationResult<T> {
  data: T | null;
  error: PostgrestError | null;
}

// ==========================================
// Generic CRUD Operations
// ==========================================

/**
 * Get all records from a table with optional filters, sorting, and pagination
 * 
 * @param tableName - The table name to query
 * @param options - Query options (filters, sort, pagination)
 * @returns QueryResult with data, error, and count
 * 
 * Example:
 * const result = await getAll('family_members', {
 *   filters: [{ column: 'user_id', value: userId }],
 *   sort: { column: 'created_at', ascending: false },
 *   pagination: { page: 1, pageSize: 10 }
 * });
 */
export const getAll = async <T>(
  tableName: keyof Database['public']['Tables'],
  options?: QueryOptions
): Promise<QueryResult<T>> => {
  try {
    console.log(`📊 [GenericService] getAll from ${tableName}`, options);
    
    let query = supabase.from(tableName).select('*' as any, { count: 'exact' as any });

    // Apply filters
    if (options?.filters && options.filters.length > 0) {
      options.filters.forEach(filter => {
        const operator = filter.operator || 'eq';
        
        switch (operator) {
          case 'eq':
            query = query.eq(filter.column, filter.value);
            break;
          case 'neq':
            query = query.neq(filter.column, filter.value);
            break;
          case 'gt':
            query = query.gt(filter.column, filter.value);
            break;
          case 'gte':
            query = query.gte(filter.column, filter.value);
            break;
          case 'lt':
            query = query.lt(filter.column, filter.value);
            break;
          case 'lte':
            query = query.lte(filter.column, filter.value);
            break;
          case 'like':
            query = query.like(filter.column, `%${filter.value}%`);
            break;
          case 'ilike':
            query = query.ilike(filter.column, `%${filter.value}%`);
            break;
          case 'in':
            query = query.in(filter.column, filter.value);
            break;
          default:
            query = query.eq(filter.column, filter.value);
        }
      });
    }

    // Apply sorting
    if (options?.sort) {
      query = query.order(options.sort.column, { ascending: options.sort.ascending ?? true });
    }

    // Apply pagination
    if (options?.pagination) {
      const from = (options.pagination.page - 1) * options.pagination.pageSize;
      const to = from + options.pagination.pageSize - 1;
      query = query.range(from, to);
    }

    const { data, error, count } = await query;

    if (error) {
      console.error(`❌ [GenericService] getAll error from ${tableName}:`, error);
      return { data: null, error, count: null };
    }

    console.log(`✅ [GenericService] getAll from ${tableName}: ${count} records`);
    return { data, error: null, count };
  } catch (err) {
    console.error(`❌ [GenericService] getAll exception from ${tableName}:`, err);
    return { data: null, error: err as PostgrestError, count: null };
  }
};

/**
 * Get a single record by ID
 * 
 * @param tableName - The table name
 * @param id - The record ID (UUID)
 * @returns SingleResult with data or error
 * 
 * Example:
 * const result = await getById('family_members', 'uuid-here');
 */
export const getById = async <T>(
  tableName: keyof Database['public']['Tables'],
  id: string
): Promise<SingleResult<T>> => {
  try {
    console.log(`📊 [GenericService] getById from ${tableName}:`, id);
    
    const { data, error } = await supabase
      .from(tableName)
      .select('*' as any)
      .eq('id', id)
      .single() as any;

    if (error) {
      console.error(`❌ [GenericService] getById error from ${tableName}:`, error);
      return { data: null, error };
    }

    console.log(`✅ [GenericService] getById from ${tableName}: success`);
    return { data, error: null };
  } catch (err) {
    console.error(`❌ [GenericService] getById exception from ${tableName}:`, err);
    return { data: null, error: err as PostgrestError };
  }
};

/**
 * Create a new record
 * 
 * @param tableName - The table name
 * @param data - The record data to insert
 * @returns MutationResult with created data or error
 * 
 * Example:
 * const result = await createRecord('family_members', {
 *   user_id: userId,
 *   name: 'John Doe',
 *   age: 35
 * });
 */
export const createRecord = async <T>(
  tableName: keyof Database['public']['Tables'],
  data: any
): Promise<MutationResult<T>> => {
  try {
    console.log(`📝 [GenericService] createRecord in ${tableName}:`, data);
    
    const { data: result, error } = await supabase
      .from(tableName)
      .insert(data)
      .select()
      .single() as any;

    if (error) {
      console.error(`❌ [GenericService] createRecord error in ${tableName}:`, error);
      return { data: null, error };
    }

    console.log(`✅ [GenericService] createRecord in ${tableName}: success`);
    return { data: result, error: null };
  } catch (err) {
    console.error(`❌ [GenericService] createRecord exception in ${tableName}:`, err);
    return { data: null, error: err as PostgrestError };
  }
};

/**
 * Update a record by ID
 * 
 * @param tableName - The table name
 * @param id - The record ID to update
 * @param data - The data to update
 * @returns MutationResult with updated data or error
 * 
 * Example:
 * const result = await updateRecord('family_members', 'uuid-here', {
 *   name: 'Jane Doe'
 * });
 */
export const updateRecord = async <T>(
  tableName: keyof Database['public']['Tables'],
  id: string,
  data: any
): Promise<MutationResult<T>> => {
  try {
    console.log(`✏️ [GenericService] updateRecord in ${tableName}:`, id, data);
    
    const { data: result, error } = await supabase
      .from(tableName)
      .update(data)
      .eq('id', id)
      .select()
      .single() as any;

    if (error) {
      console.error(`❌ [GenericService] updateRecord error in ${tableName}:`, error);
      return { data: null, error };
    }

    console.log(`✅ [GenericService] updateRecord in ${tableName}: success`);
    return { data: result, error: null };
  } catch (err) {
    console.error(`❌ [GenericService] updateRecord exception in ${tableName}:`, err);
    return { data: null, error: err as PostgrestError };
  }
};

/**
 * Delete a record by ID
 * 
 * @param tableName - The table name
 * @param id - The record ID to delete
 * @returns MutationResult with error status
 * 
 * Example:
 * const result = await deleteRecord('family_members', 'uuid-here');
 */
export const deleteRecord = async (
  tableName: keyof Database['public']['Tables'],
  id: string
): Promise<MutationResult<null>> => {
  try {
    console.log(`🗑️ [GenericService] deleteRecord from ${tableName}:`, id);
    
    const { error } = await supabase
      .from(tableName)
      .delete()
      .eq('id', id);

    if (error) {
      console.error(`❌ [GenericService] deleteRecord error from ${tableName}:`, error);
      return { data: null, error };
    }

    console.log(`✅ [GenericService] deleteRecord from ${tableName}: success`);
    return { data: null, error: null };
  } catch (err) {
    console.error(`❌ [GenericService] deleteRecord exception from ${tableName}:`, err);
    return { data: null, error: err as PostgrestError };
  }
};

/**
 * Bulk create multiple records
 * 
 * @param tableName - The table name
 * @param records - Array of records to insert
 * @returns MutationResult with created data or error
 */
export const bulkCreate = async <T>(
  tableName: keyof Database['public']['Tables'],
  records: any[]
): Promise<MutationResult<T[]>> => {
  try {
    console.log(`📝 [GenericService] bulkCreate in ${tableName}: ${records.length} records`);
    
    const { data, error } = await supabase
      .from(tableName)
      .insert(records)
      .select() as any;

    if (error) {
      console.error(`❌ [GenericService] bulkCreate error in ${tableName}:`, error);
      return { data: null, error };
    }

    console.log(`✅ [GenericService] bulkCreate in ${tableName}: ${data?.length} records created`);
    return { data, error: null };
  } catch (err) {
    console.error(`❌ [GenericService] bulkCreate exception in ${tableName}:`, err);
    return { data: null, error: err as PostgrestError };
  }
};

/**
 * Bulk delete multiple records by IDs
 * 
 * @param tableName - The table name
 * @param ids - Array of record IDs to delete
 * @returns MutationResult with error status
 */
export const bulkDelete = async (
  tableName: keyof Database['public']['Tables'],
  ids: string[]
): Promise<MutationResult<null>> => {
  try {
    console.log(`🗑️ [GenericService] bulkDelete from ${tableName}: ${ids.length} records`);
    
    const { error } = await supabase
      .from(tableName)
      .delete()
      .in('id', ids);

    if (error) {
      console.error(`❌ [GenericService] bulkDelete error from ${tableName}:`, error);
      return { data: null, error };
    }

    console.log(`✅ [GenericService] bulkDelete from ${tableName}: ${ids.length} records deleted`);
    return { data: null, error: null };
  } catch (err) {
    console.error(`❌ [GenericService] bulkDelete exception from ${tableName}:`, err);
    return { data: null, error: err as PostgrestError };
  }
};

/**
 * Get records with custom query (for complex queries)
 * 
 * @param tableName - The table name
 * @param queryFn - Custom query function
 * @returns QueryResult with data or error
 * 
 * Example:
 * const result = await queryCustom('meal_plans', (q) => 
 *   q.eq('user_id', userId).eq('day_of_week', 'Monday')
 * );
 */
export const queryCustom = async <T>(
  tableName: keyof Database['public']['Tables'],
  queryFn: (query: any) => any
): Promise<QueryResult<T>> => {
  try {
    console.log(`🔍 [GenericService] queryCustom on ${tableName}`);
    
    const query = supabase.from(tableName).select('*' as any, { count: 'exact' as any });
    const modifiedQuery = queryFn(query);
    const { data, error, count } = await modifiedQuery;

    if (error) {
      console.error(`❌ [GenericService] queryCustom error on ${tableName}:`, error);
      return { data: null, error, count: null };
    }

    console.log(`✅ [GenericService] queryCustom on ${tableName}: ${count} records`);
    return { data, error: null, count };
  } catch (err) {
    console.error(`❌ [GenericService] queryCustom exception on ${tableName}:`, err);
    return { data: null, error: err as PostgrestError, count: null };
  }
};
