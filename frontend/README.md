# Frontend - Happy Kitchen Plan

This folder contains all frontend files for the Happy Kitchen Plan application.

## 📁 Structure

```
frontend/
├── src/                      # Source code
│   ├── components/           # React components
│   │   ├── dashboard/        # Dashboard page components
│   │   ├── landing/          # Landing page components
│   │   └── ui/               # Reusable UI components (shadcn/ui)
│   ├── pages/                # Page components
│   ├── hooks/                # Custom React hooks
│   ├── lib/                  # Utility functions
│   ├── assets/               # Images and static assets
│   ├── App.tsx               # Main App component
│   ├── main.tsx              # Entry point
│   ├── index.css             # Global styles
│   └── App.css               # App-specific styles
│
├── public/                   # Static public assets
│   ├── favicon.ico
│   ├── placeholder.svg
│   └── robots.txt
│
├── index.html                # HTML template
├── vite.config.ts            # Vite configuration
├── tsconfig.json             # TypeScript configuration
├── tsconfig.app.json         # App-specific TypeScript config
├── tsconfig.node.json        # Node-specific TypeScript config
├── tailwind.config.ts        # Tailwind CSS configuration
├── postcss.config.js         # PostCSS configuration
├── eslint.config.js          # ESLint configuration
├── components.json           # shadcn/ui components config
└── vitest.config.ts          # Vitest testing configuration
```

## 🚀 Development

### Install Dependencies
```bash
npm install
```

### Run Development Server
```bash
npm run dev
```

The app will be available at `http://localhost:8080`

### Build for Production
```bash
npm run build
```

### Run Tests
```bash
npm run test
```

## 🎨 Technologies

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **shadcn/ui** - UI components
- **React Query** - Data fetching
- **React Router** - Routing

## 📦 Imports

- Use `@/` to import from frontend src folder
- Use `@backend/` to import from backend folder

Example:
```typescript
import Component from '@/components/Component';
import { authService } from '@backend/services/authService';
```

## 🔗 Backend Integration

The backend is located in the `../backend` folder and contains:
- Supabase client configuration
- Service layer for data operations
- Database migrations

See the backend README for more details.
