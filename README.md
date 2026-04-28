# Happy Kitchen Plan - Full Stack Application

A comprehensive meal planning application with a clear separation between frontend and backend.

## 📁 Project Structure

This project is organized into two main folders for better maintainability and clarity:

```
happy-kitchen-plan-main/
├── frontend/                 # 🎨 Frontend (React + Vite)
│   ├── src/                  #   - React components, pages, hooks
│   ├── public/               #   - Static assets
│   └── [config files]        #   - Vite, TypeScript, Tailwind configs
│
├── backend/                  # 🔧 Backend (Supabase)
│   ├── services/             #   - Business logic & data services
│   ├── integrations/         #   - Supabase client & types
│   ├── database/             #   - SQL migrations & config
│   └── config/               #   - Backend configuration
│
├── .env                      # Environment variables
├── package.json              # Dependencies
└── README.md                 # This file
```

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment
Create a `.env` file with your Supabase credentials:
```env
VITE_SUPABASE_URL="https://YOUR_PROJECT_ID.supabase.co"
VITE_SUPABASE_PUBLISHABLE_KEY="YOUR_ANON_KEY_HERE"
```

### 3. Setup Database
1. Go to your Supabase Dashboard
2. Navigate to SQL Editor
3. Run the SQL from `backend/database/migrations/001_initial_schema.sql`

### 4. Run the Application
```bash
npm run dev
```

The app will be available at `http://localhost:8080`

## 📚 Documentation

- **Frontend**: See [frontend/README.md](frontend/README.md) for frontend details
- **Backend**: See [backend/README.md](backend/README.md) for backend details
- **Supabase Setup**: See [SUPABASE_SETUP.md](SUPABASE_SETUP.md) for detailed Supabase instructions

## 🚀 Deployment

### Push to GitHub
See [GIT_PUSH_GUIDE.md](GIT_PUSH_GUIDE.md) for step-by-step instructions.

### Deploy to Netlify
See [DEPLOY_TO_NETLIFY.md](DEPLOY_TO_NETLIFY.md) for deployment guide.

**Quick Start**: See [QUICK_DEPLOY.md](QUICK_DEPLOY.md) for the fastest way to deploy!

## 🎨 Tech Stack

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **shadcn/ui** - UI components
- **React Query** - Data fetching
- **React Router** - Routing

### Backend
- **Supabase** - Backend as a Service
- **PostgreSQL** - Database
- **Row Level Security** - Data protection
- **Auth** - User authentication

## 🏗️ Architecture

### Frontend Architecture
```
Components → Hooks → Services → Backend
     ↓           ↓         ↓
   UI State   React Query  Supabase Client
```

### Backend Architecture
```
Database → Services → Frontend
   ↓          ↓
RLS Policies  Business Logic
```

## 🔗 Import Paths

### Frontend Imports
```typescript
// Import from frontend
import Component from '@/components/Component';

// Import from backend
import { authService } from '@backend/services/authService';
import { supabase } from '@backend/integrations/supabase/client';
```

## 📦 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run test` - Run tests
- `npm run lint` - Lint code

## 🔐 Security Notes

- Never commit `.env` files
- Keep `SUPABASE_SERVICE_ROLE_KEY` secret
- Row Level Security protects all database tables
- Users can only access their own data

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

MIT License

---

**Need help?** Check the individual README files in frontend/ and backend/ folders.
