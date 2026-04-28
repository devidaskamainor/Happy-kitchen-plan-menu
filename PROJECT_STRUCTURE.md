# Project Structure - Clean Organization

## 📊 Current Structure

Your project has been successfully reorganized into **frontend** and **backend** folders for better clarity and maintainability.

## 🎯 Main Directory Structure

```
happy-kitchen-plan-main/
│
├── 📁 frontend/                    # ALL FRONTEND FILES
│   ├── src/
│   │   ├── components/             # React components
│   │   │   ├── dashboard/
│   │   │   ├── landing/
│   │   │   └── ui/
│   │   ├── pages/                  # Page components
│   │   ├── hooks/                  # Custom React hooks
│   │   ├── lib/                    # Utility functions
│   │   ├── assets/                 # Images & assets
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   ├── index.css
│   │   └── App.css
│   ├── public/                     # Static assets
│   ├── index.html
│   ├── vite.config.ts
│   ├── tsconfig.json
│   ├── tailwind.config.ts
│   └── README.md                   # Frontend documentation
│
├── 📁 backend/                     # ALL BACKEND FILES
│   ├── services/                   # Business logic
│   │   └── services/
│   │       ├── authService.ts
│   │       ├── familyService.ts
│   │       ├── mealPlanService.ts
│   │       ├── groceryService.ts
│   │       ├── preferencesService.ts
│   │       ├── genericDataService.ts
│   │       └── supabaseClient.ts
│   ├── integrations/               # External connections
│   │   └── supabase/
│   │       ├── client.ts
│   │       └── types.ts
│   ├── supabase/                   # Database files
│   │   ├── migrations/
│   │   │   └── 001_initial_schema.sql
│   │   └── config.toml
│   ├── config/                     # Configuration
│   └── README.md                   # Backend documentation
│
├── .env                            # Environment variables
├── .env.example
├── package.json                    # Dependencies
├── README.md                       # Main documentation
└── SUPABASE_SETUP.md              # Supabase guide
```

## ✅ What Was Done

### 1. Created Frontend Folder
All UI-related files are now in `frontend/`:
- ✅ React components (dashboard, landing, UI components)
- ✅ Pages (Auth, Dashboard, Onboarding, etc.)
- ✅ Hooks (useAuth, etc.)
- ✅ Assets (images, logos)
- ✅ Styles (CSS files)
- ✅ Configuration files (Vite, TypeScript, Tailwind)
- ✅ Public assets (favicon, robots.txt)

### 2. Created Backend Folder
All data/business logic files are now in `backend/`:
- ✅ Services (auth, family, meal plans, grocery, preferences)
- ✅ Supabase client and integrations
- ✅ Database migrations
- ✅ TypeScript types for database

### 3. Updated Configuration
- ✅ Added `@backend/` alias in Vite config
- ✅ Updated TypeScript paths to support backend imports
- ✅ Updated import paths in frontend files

### 4. Created Documentation
- ✅ `frontend/README.md` - Frontend structure and usage
- ✅ `backend/README.md` - Backend structure and usage
- ✅ `README.md` - Main project overview
- ✅ `PROJECT_STRUCTURE.md` - This file

## 🔗 Import Paths

### From Frontend to Backend
```typescript
// Import services
import * as authService from '@backend/services/services/authService';
import * as familyService from '@backend/services/familyService';

// Import Supabase client
import { supabase } from '@backend/integrations/supabase/client';
import type { Database } from '@backend/integrations/supabase/types';
```

### Within Frontend
```typescript
// Import components
import Header from '@/components/NavLink';
import Dashboard from '@/pages/Dashboard';

// Import hooks
import { useAuth } from '@/hooks/useAuth';
```

## 📋 File Classification

### Frontend Files (UI Layer)
- **Components**: Visual React components
- **Pages**: Route-based page components
- **Hooks**: React hooks for state management
- **Assets**: Images, logos, icons
- **Styles**: CSS and styling files
- **Configs**: Build and development configs

### Backend Files (Data Layer)
- **Services**: Business logic and data operations
- **Integrations**: External service connections (Supabase)
- **Database**: SQL migrations and schema
- **Types**: TypeScript type definitions

## 🚀 How to Run

### Development
```bash
npm run dev
```
Runs the frontend development server at `http://localhost:8080`

### Build
```bash
npm run build
```
Builds the frontend for production

### Database Setup
1. Go to Supabase Dashboard
2. Run SQL from `backend/supabase/migrations/001_initial_schema.sql`

## 💡 Benefits of This Structure

1. **Clear Separation**: Frontend and backend are completely separate
2. **Easy to Understand**: Anyone can see what's UI vs what's data logic
3. **Scalable**: Easy to add features without confusion
4. **Maintainable**: Changes to UI don't affect backend and vice versa
5. **Team Friendly**: Frontend and backend developers can work independently
6. **Well Documented**: Each folder has its own README

## 📝 Notes

- The `package.json` remains at the root level (shared dependencies)
- Environment variables (`.env`) are at the root (used by both)
- The frontend imports backend code using the `@backend/` alias
- All database migrations are in `backend/supabase/migrations/`

## 🎓 For Beginners

**Frontend** = What users see and interact with (buttons, forms, pages)
**Backend** = How data is stored and managed (database, authentication, business logic)

Think of it like a restaurant:
- **Frontend** = Dining area, menu, tables (customer-facing)
- **Backend** = Kitchen, storage, recipes (behind the scenes)
