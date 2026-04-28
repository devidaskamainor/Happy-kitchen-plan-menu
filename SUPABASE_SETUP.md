# Happy Kitchen Plan - Supabase Integration

A full-stack meal planning application with Supabase backend, featuring multi-table CRUD operations, authentication, and a scalable data layer.

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- Supabase account (free tier works)
- Basic knowledge of React and databases

### Setup Instructions

#### 1. Get Your Supabase Credentials

1. Go to [Supabase Dashboard](https://app.supabase.com)
2. Create a new project or use existing one
3. Navigate to **Project Settings** → **API**
4. Copy these values:
   - **Project URL**: `https://YOUR_PROJECT_ID.supabase.co`
   - **anon/public key**: `eyJhbGc...` (starts with eyJ)
   - **service_role key**: Keep this secret!

#### 2. Configure Environment Variables

1. Copy the example env file:
   ```bash
   cp .env.example .env
   ```

2. Update `.env` with your credentials:
   ```env
   VITE_SUPABASE_URL="https://YOUR_PROJECT_ID.supabase.co"
   VITE_SUPABASE_PUBLISHABLE_KEY="YOUR_ANON_KEY_HERE"
   VITE_SUPABASE_PROJECT_ID="YOUR_PROJECT_ID"
   SUPABASE_SERVICE_ROLE_KEY="YOUR_SERVICE_ROLE_KEY_HERE"
   ```

**⚠️ Security Note:**
- NEVER commit `.env` to version control
- NEVER expose `SUPABASE_SERVICE_ROLE_KEY` in frontend code
- The PostgreSQL connection URI is for database migrations only, not for app code

#### 3. Run Database Migrations

You have two options:

**Option A: Using Supabase Dashboard (Easiest)**

1. Go to your Supabase project dashboard
2. Navigate to **SQL Editor**
3. Copy the contents of `supabase/migrations/001_initial_schema.sql`
4. Paste and run the SQL script
5. Verify tables are created in **Table Editor**

**Option B: Using Supabase CLI**

```bash
# Install Supabase CLI globally
npm install -g supabase

# Link your project
supabase link --project-ref YOUR_PROJECT_ID

# Run migrations
supabase db push
```

#### 4. Install Dependencies

```bash
npm install
```

#### 5. Run the Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:8080`

## 📁 Project Structure

```
happy-kitchen-plan-main/
├── src/
│   ├── services/              # Backend data layer
│   │   ├── supabaseClient.ts       # Supabase client configuration
│   │   ├── genericDataService.ts   # Generic CRUD for any table
│   │   ├── authService.ts          # Authentication operations
│   │   ├── familyService.ts        # Family members CRUD
│   │   ├── mealPlanService.ts      # Meal plans CRUD
│   │   ├── groceryService.ts       # Grocery items CRUD
│   │   └── preferencesService.ts   # User preferences CRUD
│   │
│   ├── hooks/                 # React Query hooks
│   │   ├── useAuth.tsx             # Auth context & provider
│   │   ├── useFamilyMembers.ts     # Family data hooks
│   │   ├── useMealPlans.ts         # Meal plan hooks
│   │   ├── useGroceryItems.ts      # Grocery hooks
│   │   └── usePreferences.ts       # Preferences hooks
│   │
│   ├── components/            # UI components
│   │   ├── common/                 # Reusable components
│   │   │   ├── DataTable.tsx
│   │   │   ├── DataForm.tsx
│   │   │   ├── ConfirmDialog.tsx
│   │   │   └── LoadingSkeleton.tsx
│   │   ├── dashboard/              # Dashboard sections
│   │   └── ProtectedRoute.tsx      # Auth guard
│   │
│   ├── pages/                 # Page components
│   │   ├── Auth.tsx                  # Login/Signup
│   │   ├── Dashboard.tsx             # Main dashboard
│   │   └── Onboarding.tsx            # User onboarding
│   │
│   ├── integrations/supabase/
│   │   ├── client.ts                 # Supabase client instance
│   │   └── types.ts                  # TypeScript database types
│   │
│   └── utils/                 # Helper functions
│       ├── constants.ts              # App constants
│       ├── validators.ts             # Zod schemas
│       └── dataTransformers.ts       # Data formatting
│
├── supabase/
│   ├── migrations/
│   │   └── 001_initial_schema.sql    # Database schema
│   ├── seed.sql                      # Sample data
│   └── config.toml                   # Supabase config
│
└── .env                         # Environment variables (gitignored)
```

## 🗄️ Database Schema

The application uses 5 main tables:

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
- Supports filtering by day and meal type

### 4. **grocery_items**
Shopping list items.
- Fields: `id`, `user_id`, `name`, `category`, `quantity`, `unit`, `is_purchased`, `meal_plan_id`
- Can be auto-generated from meal plans

### 5. **user_preferences**
User dietary preferences and settings.
- One-to-one relationship with users
- Fields: `id`, `user_id`, `dietary_preference`, `calorie_target`, `avoid_ingredients`, `cuisines`, `servings`

### Row Level Security (RLS)

All tables have RLS enabled. Users can ONLY access their own data:
- ✅ Users can CRUD their own records
- ❌ Users cannot see other users' data
- ✅ Automatic enforcement at database level

## 🔧 Service Layer

### Generic Data Service

The foundation for all CRUD operations. Supports ANY table:

```typescript
import { getAll, getById, createRecord, updateRecord, deleteRecord } from '@/services/genericDataService';

// Get all records with filters, pagination, sorting
const result = await getAll('family_members', {
  filters: [
    { column: 'user_id', value: userId },
    { column: 'age', value: 18, operator: 'gte' }
  ],
  sort: { column: 'created_at', ascending: false },
  pagination: { page: 1, pageSize: 10 }
});

// Create a record
const created = await createRecord('family_members', {
  user_id: userId,
  name: 'John Doe',
  age: 35
});

// Update a record
const updated = await updateRecord('family_members', recordId, {
  name: 'Jane Doe'
});

// Delete a record
const deleted = await deleteRecord('family_members', recordId);
```

### Table-Specific Services

Type-safe wrappers with automatic user scoping:

```typescript
import * as familyService from '@/services/familyService';

// Get all family members for current user
const { data, error } = await familyService.getFamilyMembers();

// Create a family member
const created = await familyService.createFamilyMember({
  name: 'Sarah',
  age: 38,
  dietary_preference: 'Veg'
});

// Update
await familyService.updateFamilyMember(id, { age: 39 });

// Delete
await familyService.deleteFamilyMember(id);
```

## 🔐 Authentication

### Using the Auth Context

```typescript
import { useAuth } from '@/hooks/useAuth';

function MyComponent() {
  const { user, profile, loading, login, logout, signup } = useAuth();

  const handleLogin = async () => {
    await login({
      email: 'user@example.com',
      password: 'password123'
    });
  };

  if (loading) return <div>Loading...</div>;
  if (!user) return <div>Please log in</div>;

  return <div>Welcome, {profile?.full_name}!</div>;
}
```

### Protected Routes

```typescript
import { ProtectedRoute } from '@/components/ProtectedRoute';

function App() {
  return (
    <Routes>
      <Route path="/auth" element={<Auth />} />
      <Route path="/dashboard/*" element={
        <ProtectedRoute>
          <Dashboard />
        </ProtectedRoute>
      } />
    </Routes>
  );
}
```

## 🎯 Features

### ✅ Implemented
- [x] Supabase client configuration with error handling
- [x] Generic CRUD service for any table
- [x] Type-safe table-specific services
- [x] Email/password authentication
- [x] Session management
- [x] Row Level Security (RLS)
- [x] Automatic profile creation on signup
- [x] TypeScript types from database schema
- [x] React Query integration for caching
- [x] Auth context provider
- [x] Database migrations
- [x] Comprehensive logging

### 🚧 Coming Soon
- [ ] React Query hooks for all tables (in progress)
- [ ] Protected route component
- [ ] Updated dashboard with Supabase data
- [ ] CRUD UI components (DataTable, DataForm)
- [ ] Form validation with Zod
- [ ] Error boundaries
- [ ] Loading skeletons
- [ ] Seed data for testing
- [ ] Social auth (Google, GitHub)
- [ ] Password reset flow
- [ ] Real-time subscriptions

## 📝 Testing CRUD Operations

### Via Supabase Dashboard

1. **Sign up a user** through the app UI
2. **Check profiles table** - should auto-create
3. **Add family members** through the app
4. **Verify in Table Editor** - data should appear
5. **Test RLS** - create another user, they shouldn't see first user's data

### Via SQL Editor

```sql
-- Check your profile
SELECT * FROM profiles WHERE email = 'your@email.com';

-- Check family members
SELECT * FROM family_members WHERE user_id = 'your-user-id';

-- Test RLS (should return empty for other users)
SELECT * FROM family_members WHERE user_id != 'your-user-id';
```

## 🔒 Security Best Practices

1. **Never expose service_role key** in frontend code
2. **Use RLS policies** to protect data
3. **Validate input** on both client and server
4. **Use environment variables** for all secrets
5. **Enable email confirmation** in production
6. **Set up rate limiting** for auth endpoints
7. **Monitor logs** in Supabase dashboard

## 🐛 Troubleshooting

### "Missing VITE_SUPABASE_URL environment variable"
- Check `.env` file exists and has correct values
- Restart dev server after changing `.env`

### "permission denied for table"
- RLS policies may not be set up correctly
- Run the migration SQL script again
- Check you're authenticated before making requests

### "relation does not exist"
- Tables haven't been created yet
- Run the migration in Supabase dashboard or via CLI

### Auth not working
- Check browser console for errors
- Verify Supabase URL and anon key are correct
- Check Auth settings in Supabase dashboard (email confirmation, etc.)

## 📚 Resources

- [Supabase Documentation](https://supabase.com/docs)
- [Supabase JS Client](https://supabase.com/docs/reference/javascript/introduction)
- [React Query Documentation](https://tanstack.com/query/latest)
- [Row Level Security Guide](https://supabase.com/docs/guides/auth/row-level-security)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 💡 Tips

### Performance
- Use indexed columns for filtering (`user_id`, `day_of_week`)
- Enable React Query caching (already configured)
- Lazy load large datasets with pagination

### Development
- Use Supabase Dashboard to inspect data in real-time
- Check Network tab for API calls
- Use React Query DevTools for cache inspection
- Enable verbose logging in development

### Production
- Enable email confirmation for signups
- Set up custom SMTP for transactional emails
- Monitor database usage and query performance
- Set up backups and point-in-time recovery

---

**Need help?** Check the troubleshooting section or open an issue on GitHub.

**Happy coding! 🎉**
