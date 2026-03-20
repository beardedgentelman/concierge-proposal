<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.

## Project Overview

This is a full-stack Next.js application for a luxury travel concierge to create, send, and manage itinerary proposals for members. Members can view, approve, and "pay" for proposals.

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- Styling: Tailwind CSS (no component libraries)
- Database: SQLite with Prisma ORM
- Language: TypeScript throughout

## Architecture

Feature-based (domain-driven) organization under `src/core/`. Each feature is a self-contained module.

```
src/
├── app/[locale]/              # Next.js App Router
│   ├── (backend)/             # Auth-protected dashboard routes
│   ├── (public)/              # Public-facing routes
│   └── api/                   # REST API routes
├── common/ui/                 # UI-based shared components
├── core/                      # Feature modules
│   └── <feature>/
│       ├── components/        # React components
│       ├── hooks/             # Custom hooks & stores
│       ├── services/          # Business logic
│       ├── types/             # Types & Zod schemas
│       └── utils/             # Feature-specific utilities
├── db/                        # Prisma ORM & generated Zod types
└── util/                      # Global utility functions
```

## Key Conventions

### Components

- **Functional components only** — no class components
- Use `'use client'` directive for interactive/stateful components; default to server components
- UI primitives live in `src/common/ui/`
- Feature components live in `src/core/<feature>/components/`

### Styling

- Concierge View: Clean, efficient, professional – minimal decoration, focus on functionality.
- Member View: Luxury feel – whitespace, elegant typography (Tailwind's font-serif, subtle gradients, soft shadows), premium presentation.
- Use Tailwind utility classes; no external component libraries.

### State Management

- **Zustand** — primary client-side state. Uses `persist` middleware for localStorage
- **React Query (TanStack Query)** — server state, caching, mutations
- **React Context** — provider patterns at layout boundaries

### Forms

- **react-hook-form** + `zodResolver()` for validation
- Zod schemas shared between client validation and API validation

### API Routes

- REST / Next.js Route Handlers
- Validate input with `validateBody()` (Zod)
- Return responses via `ApiResponse.success()` / `ApiResponse.error()`
- Prisma for database queries with typed includes/selects

### Data Fetching

- Server components: direct Prisma/service calls
- Client components: TanStack Query with `useQuery` / `useMutation`
- Query key constants: e.g., `EXPERIENCES_QUERY_KEY`

## Naming Conventions

| Type | Convention | Example |
|------|-----------|---------|
| Components | PascalCase `.tsx` | `ExperienceCard.tsx` |
| Services/Utils | kebab-case `.ts` | `get-experience-details.ts` |
| Hooks | camelCase with `use` prefix | `useCartStore.ts` |
| Types/Interfaces | PascalCase, `Props` suffix for component props | `ButtonProps`, `ExperienceDetails` |
| Zod schemas | PascalCase with `Schema` suffix | `VendorUpdateSchema` |
| DB types | `DB` prefix for Prisma types | `DBVendor`, `DBExperience` |
| Constants | UPPER_SNAKE_CASE | `MOBILE_BREAKPOINT` |
| Query keys | UPPER_SNAKE_CASE with `_QUERY_KEY` suffix | `ADMIN_EXPERIENCES_QUERY_KEY` |

## Linting & Formatting

- **ESLint 9** — flat config (`eslint.config.mjs`), TypeScript-aware
- **Prettier** — single quotes, trailing commas, 100 char width, 2-space indent
- **Import sorting** (eslint-plugin-simple-import-sort):
    1. React & third-party (except `@`)
    2. `@/*` internal imports
    3. Relative imports
    4. CSS/SCSS imports

## Database

- **SQLite** via Prisma ORM
- Schema: `prisma/schema.prisma`
- Migrations: `prisma/migrations/`
- Auto-generated Zod types via `zod-prisma-types`
- Commands: `npm run db:migrate`, `npm run db:reset`, `npm run db:seed`

## Do's and Don'ts

- **Do** use Zod schemas for all validation (forms + API)
- **Do** use server components by default; add `'use client'` only when needed
- **Do** use `@/*` path aliases for imports
- **Do** keep feature logic inside `src/core/<feature>/`
- **Do** use `cn()` for combining Tailwind classes
- **Do** use semantic correct HTML
- **Do** use `npm` or `yarn`
- **Do** Always use Context7 when I need library/API documentation, code generation, setup or configuration steps without me having to explicitly ask.
- **Don't** use `any` as a type. Always create type interface.
- **Don't** use class components
- **Don't** create separate CSS/SCSS files — use Tailwind utilities
- **Don't** put feature-specific code in `src/common/`
- **Don't** skip Zod validation on API endpoints

<!-- END:nextjs-agent-rules -->
