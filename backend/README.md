# Backend - Happy Kitchen Plan

This folder contains all backend files for the Happy Kitchen Plan application.

## 📁 Structure

```
backend/
├── services/                 # Service layer (Business Logic)
│   ├── authService.ts        # Authentication operations
│   ├── familyService.ts      # Family members CRUD
│   ├── mealPlanService.ts    # Meal plans CRUD
│   ├── groceryService.ts     # Grocery items CRUD
│   ├── preferencesService.ts # User preferences CRUD
│   ├── genericDataService.ts # Generic CRUD for any table
│   └── supabaseClient.ts     # Supabase client configuration
│
├── integrations/             # External integrations
│   └── supabase/
│       ├── client.ts         # Supabase client instance
│       └── types.ts          # TypeScript database types
│
├── database/                 # Database configuration
│   ├── migrations/           # SQL migration files
│   │   └── 001_initial_schema.sql
│   └── config.toml           # Supabase configuration
│
└── config/                   # Backend configuration files
```

## 🗄️ Database Schema

The application uses Supabase (PostgreSQL) with the following tables:

### 1. **profiles**
Extends `auth.users` with user profile data.
- Auto-created on signup via database trigger
- Fields: `id`, `full_name`, `email`, `avatar_url`, timestamps

### 2. **family_members**
Store family member information.
- Fields: `id`, `user_id`, `name`, `age`, `dietary_preference`, `allergies`, `health_goal`
- One-to-many: One user → Many family members

### 3. **meal_plans**
Weekly meal planning data.
- Fields: `id`, `user_id`, `day_of_week`, `meal_type`, `recipe_name`, `calories`, `protein_grams`, `ingredients`, `preferences`

### 4. **grocery_items**
Shopping list items.
- Fields: `id`, `user_id`, `name`, `category`, `quantity`, `unit`, `is_purchased`, `meal_plan_id`

### 5. **user_preferences**
User dietary preferences and settings.
- One-to-one relationship with users
- Fields: `id`, `user_id`, `dietary_preference`, `calorie_target`, `avoid_ingredients`, `cuisines`, `servings`

### Row Level Security (RLS)
All tables have RLS enabled. Users can ONLY access their own data.

## 🔧 Service Layer

### Supabase Client
Located in `services/supabaseClient.ts` - configured singleton for database connections.

### Generic Data Service
The foundation for all CRUD operations in `genericDataService.ts`. Supports ANY table:

```typescript
import { getAll, createRecord, updateRecord, deleteRecord } from '@backend/services/genericDataService';

// Get all records with filters
const result = await getAll('family_members', {
  filters: [{ column: 'user_id', value: userId }],
  sort: { column: 'created_at', ascending: false }
});

// Create a record
const created = await createRecord('family_members', {
  user_id: userId,
  name: 'John Doe',
  age: 35
});
```

### Table-Specific Services
Type-safe wrappers with automatic user scoping:

```typescript
import * as familyService from '@backend/services/familyService';

// Get all family members for current user
const { data, error } = await familyService.getFamilyMembers();

// Create a family member
const created = await familyService.createFamilyMember({
  name: 'Sarah',
  age: 38,
  dietary_preference: 'Veg'
});
```

## 🔐 Authentication

The `authService.ts` provides:
- Email/password signup and login
- Session management
- Profile management
- Auth state listeners
- Password reset

## 📦 Setup

### 1. Configure Environment Variables
Create a `.env` file in the project root with:
```env
VITE_SUPABASE_URL="https://YOUR_PROJECT_ID.supabase.co"
VITE_SUPABASE_PUBLISHABLE_KEY="YOUR_ANON_KEY_HERE"
```

### 2. Run Database Migrations
1. Go to Supabase Dashboard → SQL Editor
2. Copy contents of `database/migrations/001_initial_schema.sql`
3. Paste and run the SQL script
4. Verify tables are created in Table Editor

## 🔗 Frontend Integration

The frontend is located in the `../frontend` folder and imports backend services using the `@backend/` alias.

Example:
```typescript
import { supabase } from '@backend/integrations/supabase/client';
import * as authService from '@backend/services/authService';
```

## 🔒 Security Best Practices

1. **Never expose service_role key** in frontend code
2. **Use RLS policies** to protect data
3. **Validate input** on both client and server
4. **Use environment variables** for all secrets
5. **Enable email confirmation** in production

## 📚 Resources

- [Supabase Documentation](https://supabase.com/docs)
- [Supabase JS Client](https://supabase.com/docs/reference/javascript/introduction)
- [Row Level Security Guide](https://supabase.com/docs/guides/auth/row-level-security)
