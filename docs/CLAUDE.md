# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## ⚠️ CRITICAL CONSTRAINTS

### DO NOT ALTER BACKEND CONNECTIONS

**ABSOLUTE RULE**: Do NOT modify any backend connection configurations, API endpoints, or integration points:

- **NO changes** to `/src/lib/supabase.ts` (Supabase client config)
- **NO changes** to `/src/lib/api-client.ts` (Axios/backend client config)
- **NO changes** to adapter layer endpoints or base URLs
- **NO changes** to environment variable usage for API connections
- **NO changes** to authentication token handling or interceptors

**If you need to modify backend connections, STOP and ask the user first.**

### Integration Phase Guidelines

**This frontend is in active integration with a FastAPI backend. Handle with care:**

- ALWAYS read existing code before suggesting modifications
- Prefer editing existing patterns over introducing new approaches
- Backend tests are managed separately - only run/modify frontend tests
- When uncertain about architectural decisions, ask the user first

The codebase uses a dual-path architecture (direct Supabase + FastAPI backend via adapter layer). Understanding this architecture is critical before making changes.

---

## Project Overview

This is the frontend for **Timeless Love**, a multi-generational family social platform. Built with React 18, TypeScript, Vite, and Tailwind CSS 4, featuring a glassmorphism design system. The frontend integrates with both Supabase (direct) and a FastAPI backend (proxied) using a dual-path architecture.

## Development Commands

**Package Manager**: Always use `bun` (per user's global instructions).

### Running the Application

```bash
# Start development server
bun run dev

# Build for production (auto-generates backend types first)
bun run build

# Preview production build
bun run preview
```

### Type Generation

```bash
# Generate TypeScript types from backend OpenAPI spec
bun run generate:types

# Note: Types are auto-generated before each build via prebuild script
```

### Testing

```bash
# Run all tests
bun test

# Run tests in UI mode
bun run test:ui

# Run tests once (non-watch mode)
bun run test:run

# Run tests with coverage
bun run test:coverage
```

**Testing Constraint**: ⚠️ **ONLY FRONTEND TESTS** should be run or modified. Backend tests are managed separately.

### Bun-Specific Guidelines

This project uses **Bun** as the JavaScript runtime and package manager.

**Key Bun Commands**:
- Use `bun <file>` instead of `node <file>` or `ts-node <file>`
- Use `bun test` instead of `jest` or `vitest`
- Use `bun install` instead of `npm install`
- Use `bun run <script>` instead of `npm run <script>`
- Bun automatically loads `.env` files - no `dotenv` package needed

**Bun APIs** (if needed):
- `Bun.file` - Prefer over `node:fs` readFile/writeFile
- Built-in `WebSocket` - Don't use `ws` package
- `bun:test` - Native test runner (though we use Vitest for compatibility)

**Note**: While Bun has native testing and bundling, this project currently uses Vite for better React ecosystem compatibility. Consider migrating to pure Bun tooling in the future.

## Architecture

### Dual-Path Integration Strategy

This application uses two integration paths:

#### GREEN PATH (Direct Supabase)
**Status**: ✅ Primary path for ~90% of operations

**Used For**:
- Authentication (signup, login, logout, password reset) via Supabase GoTrue
- Simple CRUD on `user_profiles`, `family_units`, `memories`, `reactions`, `comments`
- Direct database queries with Row Level Security (RLS)

**Implementation**:
- `/src/lib/supabase.ts` - Supabase client configuration
- `/src/services/auth.ts` - Auth service using Supabase SDK
- Components may directly call `supabase.from('table_name')`

**Benefits**: Low latency, RLS security, simple implementation

#### ORANGE PATH (FastAPI Backend via Adapter Layer)
**Status**: ✅ **ADAPTER LAYER IMPLEMENTED** - Integration ready at `/adaptor/v1/*`

**⚠️ CRITICAL CHANGE**: All Orange Path API calls now go through the **Adapter Layer** at `/adaptor/v1/*` instead of `/api/v1/*`.

**Adapter Benefits**:
- Request/response transformation and validation
- Consistent error format across all endpoints
- Automatic data normalization
- Input/output sanitization
- Structured logging with request IDs

**Currently Used**:
- `POST /adaptor/v1/storage/upload-url` - Generate signed upload URLs (should be updated from `/api/v1/`)

**Available Adapter Endpoints** (not yet integrated in frontend):
- `POST /adaptor/v1/memories` - Memory creation with validation and analytics
- `GET /adaptor/v1/feed` - Paginated feed with engagement scoring
- `POST /adaptor/v1/feed/memories/:id/reactions` - Reactions with analytics
- `POST /adaptor/v1/feed/memories/:id/comments` - Comments with analytics
- `POST /adaptor/v1/invites` - Family invitations
- Additional memory and storage endpoints

**Implementation**:
- `/src/lib/api-client.ts` - Axios client with auth interceptor (UPDATE: should use `/adaptor/v1/` base URL)
- `/src/services/` - Service modules for backend integration
- Backend: `/backend/adapters/` - Complete adapter layer with transformers, validators, middleware

**Future Integration**: Complex operations (feed algorithms, analytics, media processing) will migrate to this path. Frontend services need to be wired into components.

### Project Structure

```
frontend/
├── src/
│   ├── app/
│   │   ├── App.tsx                    # Main app with routing
│   │   ├── AppContent.tsx             # Authenticated content wrapper
│   │   └── components/
│   │       ├── auth/                  # Auth forms (signup, login, password reset)
│   │       ├── dashboard/             # Dashboard views
│   │       ├── feed/                  # Feed and memory cards
│   │       ├── memories/              # Memory creation and display
│   │       ├── landing/               # Landing page components
│   │       ├── checkout/              # Stripe checkout integration
│   │       ├── brand/                 # Branding components
│   │       └── ui/                    # Design system components
│   ├── contexts/
│   │   └── AuthContext.tsx            # Auth context provider (wraps Zustand)
│   ├── store/
│   │   └── useAuthStore.ts            # Zustand auth state management
│   ├── services/
│   │   ├── auth.ts                    # Auth service (Green Path)
│   │   ├── memories.ts                # Memories service (Orange Path - not fully used)
│   │   ├── feed.ts                    # Feed service (Orange Path - not fully used)
│   │   └── storage.ts                 # Storage service (Orange Path - partial)
│   ├── lib/
│   │   ├── supabase.ts                # Supabase client
│   │   ├── api-client.ts              # Axios client for backend
│   │   ├── stripe-client.ts           # Stripe integration
│   │   ├── validation.ts              # Form validation utilities
│   │   ├── error-handler.ts           # Error handling utilities
│   │   └── utils.ts                   # General utilities
│   ├── types/
│   │   └── api.ts                     # Auto-generated backend types
│   ├── styles/
│   │   ├── theme.css                  # Design tokens
│   │   └── fonts.css                  # Font imports
│   ├── tests/
│   │   └── setup.ts                   # Vitest test setup
│   └── main.tsx                       # Application entry point
├── scripts/
│   └── generate-types.ts              # OpenAPI type generation script
├── supabase/                          # Supabase schema files (legacy)
├── docs/                              # Frontend-specific documentation
└── guidelines/                        # Development guidelines
```

### State Management

**Architecture**: Dual-layer auth state management

1. **Zustand Store** (`/src/store/useAuthStore.ts`):
   - Core state: `session`, `user`, `profile`, `subscriptionStatus`, `isLoading`
   - Actions: `setSession`, `setProfile`, `initialize`, `signOut`
   - Initializes on app load, sets up Supabase auth listener
   - Queries `profiles` table (note: not `user_profiles` - verify table name)

2. **Auth Context** (`/src/contexts/AuthContext.tsx`):
   - Wraps Zustand store for React Context API compatibility
   - Provides `useAuth()` hook for components
   - Returns: `{ user, session, profile, isLoading, signOut }`

**Data Fetching**: Currently uses manual `useState`/`useEffect`. React Query (`@tanstack/react-query`) is installed but not yet integrated. Consider migrating to React Query for Orange Path services.

**Important**: Auth state uses Zustand, not Redux. Components access auth via `useAuth()` hook, not direct Zustand store access.

### Design System

**Theme**: **Soft UI (Neumorphism) Primary** with Glassmorphism for overlays

**⚠️ CRITICAL DESIGN DECISION** (Phase 2 Complete):
This project uses a **hybrid design system**:
- **Primary (90%)**: Soft UI (neumorphism) for all page content - buttons, cards, inputs, forms
- **Accent (10%)**: Glassmorphism ONLY for modals, dialogs, overlays, and floating panels

**Component Usage Policy**:
```tsx
// ✅ Correct - Page content uses Soft UI
import { Button, Card, Input } from '@/app/components/ui';
<Card variant="elevated">
  <Input label="Email" />
  <Button variant="primary">Submit</Button>
</Card>

// ✅ Correct - Overlays use Glassmorphism
import { GlassDialog, GlassButton } from '@/app/components/ui';
<GlassDialog>
  <GlassButton>Close</GlassButton>
</GlassDialog>

// ❌ Wrong - Don't use Glass for page content
<GlassCard> // Use <Card> instead
  <GlassInput /> // Use <Input> instead
</GlassCard>
```

**Primary Components** (Soft UI - in `/src/app/components/ui/`):
- `button.tsx` → re-exports `SoftButton` (neumorphic with elevation shadows)
- `card.tsx` → re-exports `SoftCard` (neumorphic with depth)
- `input.tsx` → re-exports `SoftInput` (neumorphic with inset focus)
- `role-badge.tsx` - Role badges with color coding

**Overlay Components** (Glassmorphism):
- `glass-button.tsx` - Use ONLY in modals/dialogs
- `glass-card.tsx` - Use ONLY for floating panels
- `glass-input.tsx` - Use ONLY in overlay forms
- `glass-dialog.tsx` - Modal container

**Shadow System**:
```css
/* Neumorphic (Soft UI) */
--shadow-neu-light: Soft raised effect
--shadow-neu-medium: More pronounced depth
--shadow-neu-strong: Maximum elevation
--shadow-neu-inset: Pressed/focused inset

/* Material Elevation */
--shadow-elevation-1 through 5: Standard drop shadows
```

**Color Roles**:
- Adult: Slate Blue (#475569)
- Teen: Purple (#7c3aed)
- Grandparent: Emerald (#059669)
- Child: Amber (#d97706) - **WCAG AA compliant**
- Pet: Pink (#ec4899)

**Animation Library**: `motion` (Framer Motion successor)
- Hover: scale 1.02, y: -2
- Tap: scale 0.98, y: 0
- Spring physics: stiffness 400, damping 17

**Typography**:
- Headings (h1-h3): Playfair Display (serif)
- Body text: Inter (sans-serif)
- All tokens properly defined in theme.css

**Full Design System**: See `/src/DESIGN_SYSTEM.md`

### Authentication Flow

1. **Signup**: User fills form → Supabase Auth creates user → Profile created in `user_profiles` → Auto-login
2. **Login**: Credentials validated → Session created → Profile fetched → Redirect to dashboard
3. **Password Reset**: Email sent via Supabase → Magic link → Update password form
4. **Token Management**: Handled automatically by Supabase SDK (Green Path) or intercepted by Axios (Orange Path)

### API Integration

**Backend Base URL**: Configured via `VITE_API_BASE_URL` env var (defaults to `https://api.timelesslove.ai`)

**⚠️ CRITICAL**: Frontend should call **adapter layer** endpoints at `/adaptor/v1/*` instead of direct backend `/api/v1/*`

### Adapter Layer Integration

**Location**: `/backend/adapters/` (fully implemented)

**Purpose**: Provides a clean, validated interface between React frontend and FastAPI backend with:
- Request/response transformation
- Data validation (Pydantic schemas)
- Error translation to consistent format
- Input/output sanitization
- Structured logging

**Endpoint Mapping**:

| Frontend Need | Adapter Endpoint | Original Backend |
|---------------|------------------|------------------|
| Memory creation | `POST /adaptor/v1/memories` | `/api/v1/memories` |
| Get feed | `GET /adaptor/v1/feed` | `/api/v1/feed` |
| Add reaction | `POST /adaptor/v1/feed/memories/:id/reactions` | `/api/v1/feed/memories/:id/reactions` |
| Add comment | `POST /adaptor/v1/feed/memories/:id/comments` | `/api/v1/feed/memories/:id/comments` |
| Upload URL | `POST /adaptor/v1/storage/upload-url` | `/api/v1/storage/upload-url` |
| Create invite | `POST /adaptor/v1/invites` | `/api/v1/invites` |

**Migration Required**: Update `/src/lib/api-client.ts` to use adapter base URL:
```typescript
const apiClient = axios.create({
  baseURL: `${API_BASE_URL}/adaptor/${API_VERSION}`,  // Changed from /api/
  headers: {
    'Content-Type': 'application/json',
  },
});
```

**Error Format**: All adapter errors return consistent structure:
```json
{
  "error": {
    "code": "ERROR_CODE",
    "message": "User-friendly error message",
    "status_code": 400,
    "details": { ... }
  }
}
```

**See Also**: `/backend/adapters/Adapter Integration.md` for complete documentation

### Type Generation

- Backend OpenAPI spec → `openapi-typescript` → `/src/types/api.ts`
- Auto-runs before each build (see `prebuild` script)
- Requires backend running at `VITE_API_BASE_URL`

### Auth Interceptor

**File**: `/src/lib/api-client.ts`
- Automatically injects Supabase access token into `Authorization` header
- Handles token refresh via Supabase SDK
- Logs detailed error information
- Token is passed through adapter to backend transparently

### Environment Configuration

**Required Variables** (`.env`):
```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

**Optional Variables**:
```env
VITE_API_BASE_URL=http://localhost:8000  # Backend URL (default: https://api.timelesslove.ai)
VITE_API_VERSION=v1                      # API version (default: v1)
VITE_SUPABASE_SERVICE_ROLE_KEY=...       # For admin operations (use cautiously)
```

**Stripe Integration**:
```env
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_...
```

### Path Aliases

- `@/` → `/src/` (configured in `vite.config.ts` and `vitest.config.ts`)

Example: `import { supabase } from '@/lib/supabase'`

### Role-Based Access Control

**Roles**: `adult`, `teen`, `child`, `grandparent`, `pet`

**Permission Matrix** (enforced by backend + RLS):
- **Adults**: Full family management, can provision children, delete any content
- **Grandparents**: Invite members, create pets, delete own content
- **Teens**: Create content, delete own content, manage own profile
- **Children**: Create content (restricted), edit own content only
- **Pets**: Profile-only, no content creation

**Family Isolation**: All data scoped to `family_unit_id` via Supabase RLS policies.

## Development Guidelines

1. **Use Service Layer**: Prefer service functions over direct Supabase queries for complex operations
2. **Type Safety**: Always import types from `/src/types/api.ts` for backend contracts
3. **Design System**:
   - **Page content**: Use `Button`, `Card`, `Input` (Soft UI re-exports)
   - **Modals/overlays**: Use `GlassButton`, `GlassCard`, `GlassInput`
   - Never mix glass components in page content
4. **Animation**: Use `motion` library for micro-interactions (see existing patterns)
5. **Error Handling**: Use `handleApiError()` from `/src/lib/error-handler.ts`
6. **Validation**: Use schema validators from `/src/lib/validation.ts`
7. **Auth State**: Access via `useAuth()` hook or `useAuthStore()` for Zustand store
8. **Testing**: Write tests in `/src/tests/` using Vitest + Testing Library

## Integration Status

**Current Phase**: Phase 2 Complete (Schema Unification)

**Known Issues**:
- Frontend bypasses Orange Path services and queries Supabase directly
- React Query not implemented (manual `useState`/`useEffect`)
- Stripe client uses `localStorage` instead of centralized auth provider
- Backend endpoints mostly unused by frontend

**Next Steps** (Phase 4):
- Implement React Query for data fetching
- Wire up Orange Path services in components
- Migrate complex operations (feed, analytics) to backend

**See Also**: `/merge/bridge.md` for detailed integration tracking

## Backend Integration

**Backend Location**: `../backend/` (FastAPI + Python 3.13)

**Backend Commands** (for reference):
```bash
# Start backend dev server (from ../backend/)
uvicorn app.main:app --reload

# Run backend tests (DO NOT RUN - backend tests are managed separately)
# pytest

# Apply backend migrations
python3 scripts/setup_supabase.py
```

**Backend Documentation**: See `../backend/CLAUDE.md` for backend-specific guidance

**API Documentation** (when backend is running):
- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc
- OpenAPI JSON: http://localhost:8000/openapi.json

## Common Tasks

### Adding a New Component

1. Create component in `/src/app/components/<category>/`
2. Use glass UI components for consistency
3. Import types from `/src/types/api.ts` if integrating with backend
4. Add animations with `motion` library
5. Test with Vitest

### Integrating a Backend Endpoint

1. Ensure backend types are generated: `bun run generate:types`
2. Create/update service in `/src/services/`
3. Import types from `/src/types/api.ts`
4. Use `apiClient` from `/src/lib/api-client.ts`
5. Handle errors with `handleApiError()`
6. Update component to use service function

### Adding a New Page/Route

1. Create page component in `/src/app/components/`
2. Add route in `/src/app/App.tsx`
3. Protect with auth if needed (check `session` in `useAuth()`)
4. Use layout components for consistency

### Debugging Auth Issues

1. Check Supabase session: `useAuthStore.getState().session`
2. Verify token in API requests (Network tab → Headers → Authorization)
3. Check RLS policies in Supabase dashboard
4. Review auth state in Zustand DevTools (if installed)
5. Check browser console for Supabase SDK errors
6. Verify profile exists in `profiles` table (used by Zustand store)

## Critical Patterns & Gotchas

### Table Name Inconsistency
**IMPORTANT**: The codebase has inconsistent table naming:
- Zustand store (`useAuthStore.ts`) queries `profiles` table
- Documentation and some code references `user_profiles` table
- Verify which table name is correct in your Supabase instance before modifying queries

### API Client Token Injection
The `apiClient` in `/src/lib/api-client.ts` automatically injects Supabase JWT tokens:
- Tokens are fetched fresh on each request via `supabase.auth.getSession()`
- 401 errors trigger automatic token refresh
- Failed refresh redirects to `/login`
- DO NOT manually add `Authorization` headers when using `apiClient`

### Auth Initialization Race Condition
`useAuthStore.initialize()` is called once on app mount. Components may render before initialization completes:
- Always check `isLoading` state before assuming user data is available
- Profile data may be null even when session exists (if profile not created yet)

### Adapter Layer vs Direct Backend
**Current State** (as of latest update):
- `apiClient` base URL is set to `/adaptor/v1/` (adapter layer)
- Most frontend code still queries Supabase directly (Green Path)
- Orange Path services exist but are not wired into components
- When adding backend integration, use adapter endpoints, not direct `/api/v1/`

### Motion Library (Not Framer Motion)
This project uses `motion` (Framer Motion's successor), not `framer-motion`:
```tsx
import { motion } from 'motion/react'; // ✅ Correct
import { motion } from 'framer-motion'; // ❌ Wrong - not installed
```

### Vite Path Alias
The `@/` alias resolves to `/src/`:
```tsx
import { supabase } from '@/lib/supabase'; // ✅ Resolves to /src/lib/supabase
```
This is configured in both `vite.config.ts` and `vitest.config.ts`.

### Type Generation Requires Backend
`bun run generate:types` fetches OpenAPI spec from backend:
- Backend must be running at `VITE_API_BASE_URL` (default: localhost:8000)
- If backend is down, type generation fails and build fails (due to prebuild hook)
- For local dev without backend, comment out `prebuild` script temporarily

## Production Readiness

**Build Process**:
1. `bun run generate:types` (auto via prebuild)
2. `vite build` → outputs to `/dist/`
3. Serve static files from `/dist/`

**Deployment Targets**:
- Vercel (recommended)
- Netlify
- Any static host (Cloudflare Pages, AWS S3 + CloudFront, etc.)

**Environment Variables**: Set in hosting platform's dashboard (same as `.env` file)

**CORS**: Backend must allow origin (configured in backend's `CORS_ORIGINS`)

## Quick File Reference

**Configuration**:
- `package.json` - Scripts and dependencies
- `vite.config.ts` - Vite config with `@/` alias
- `vitest.config.ts` - Test configuration
- `.env` - Environment variables (not in git)

**Core Architecture**:
- `src/app/App.tsx` - Root component with routing
- `src/app/AppContent.tsx` - Authenticated app shell
- `src/store/useAuthStore.ts` - Zustand auth store
- `src/contexts/AuthContext.tsx` - Auth context wrapper
- `src/lib/supabase.ts` - Supabase client (Green Path)
- `src/lib/api-client.ts` - Axios client (Orange Path)

**Services** (business logic):
- `src/services/auth.ts` - Authentication
- `src/services/memories.ts` - Memory CRUD
- `src/services/feed.ts` - Feed operations
- `src/services/storage.ts` - File uploads

**Key Utilities**:
- `src/lib/validation.ts` - Form validators
- `src/lib/error-handler.ts` - API error handling
- `src/lib/stripe-client.ts` - Stripe integration

**Generated/Auto-updated**:
- `src/types/api.ts` - Auto-generated from backend OpenAPI spec
- `bun.lock` - Dependency lock file (managed by Bun)

## Documentation

**Essential Docs**:
- `README.md` - Project overview and quick start
- `SETUP_INSTRUCTIONS.md` - Detailed environment setup
- `src/DESIGN_SYSTEM.md` - UI components and design tokens (if exists)
- `DATA_MODEL.md` - Database schema
- `docs/BACKEND_INTEGRATION.md` - Backend integration patterns

**Backend Reference**:
- `../backend/CLAUDE.md` - Backend-specific guidance
- Backend API docs: http://localhost:8000/docs (when running)

**Note**: This project has extensive design documentation (`COLOR_PALETTE_*.md`, `DESIGN_SYSTEM_AUDIT.md`, etc.). Refer to `DOCUMENTATION_INDEX.md` for a full catalog.
