# Concierge Itinerary Proposal System

A full-stack luxury travel concierge application where concierges build curated trip itineraries for members, send proposals via email, and members can review, approve, and pay to lock in their experience.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Database:** SQLite via Prisma ORM (LibSQL adapter)
- **State:** Zustand (client), TanStack React Query (server)
- **Forms:** react-hook-form + Zod validation
- **UI:** Custom components only (no component libraries)

## Quick Start

```bash
# Install dependencies
npm install

# Generate Prisma client, run migrations, and seed the database
npx prisma generate
npm run db:migrate
npm run db:seed

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — you'll be redirected to the concierge dashboard.

### One-Command Setup (after npm install)

```bash
npm run db:reset && npm run dev
```

## Project Structure

```
src/
├── app/                          # Next.js App Router
│   ├── (backend)/dashboard/      # Concierge dashboard routes
│   ├── (public)/proposal/        # Member-facing proposal view
│   └── api/                      # REST API route handlers
├── common/ui/                    # Shared UI components (Button, Modal, Card, etc.)
├── core/proposals/               # Proposal feature module
│   ├── components/               # React components
│   ├── hooks/                    # Custom hooks & Zustand stores
│   ├── services/                 # Business logic (Prisma queries)
│   ├── types/                    # TypeScript types & Zod schemas
│   └── utils/                    # Utilities (category config, date grouping)
├── core/reservations/            # Reservation feature module
├── db/                           # Prisma client singleton
└── util/                         # Global utilities (cn, formatPrice, API helpers)
```

## Key Routes

| Route | Description |
|-------|-------------|
| `/dashboard` | Concierge dashboard — list, create, manage proposals |
| `/dashboard/proposals/new` | Build a new itinerary proposal |
| `/dashboard/proposals/[id]` | View proposal detail with email log |
| `/dashboard/proposals/[id]/edit` | Edit a draft proposal |
| `/proposal/[id]` | Member view — approve, pay, reject |
| `/proposal/[id]/item/[itemId]` | Member item detail page |

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/reservations` | List member reservations |
| GET | `/api/proposals` | List all proposals (filterable by status) |
| POST | `/api/proposals` | Create a new draft proposal |
| GET | `/api/proposals/[id]` | Get proposal with items and email log |
| PATCH | `/api/proposals/[id]` | Update proposal status |
| PUT | `/api/proposals/[id]` | Update draft proposal (edit items) |
| POST | `/api/proposals/[id]/send` | Mark as sent + log simulated email |
| POST | `/api/proposals/[id]/reject` | Reject proposal with optional comment |
| DELETE | `/api/proposals/[id]/items/[itemId]` | Remove item with optional comment |

## The Full Flow

1. **Concierge** opens the dashboard and sees James Whitfield's upcoming trip to Villa Punta Mita
2. **Concierge** builds an itinerary by adding items from 6 categories (Dining, Activities, Wellness, Excursions, Transport, Experiences)
3. **Concierge** previews the proposal and clicks "Send to Member"
4. Email is logged to the `sent_emails` table and console (no real email service)
5. **Member** opens `/proposal/[id]` and sees a luxury presentation of their itinerary, grouped by day
6. **Member** can remove items (with optional feedback), approve, or reject (with optional comment)
7. **Member** clicks "Pay & Lock In" to confirm — sees a confirmation screen

## Database Commands

```bash
npm run db:migrate    # Run Prisma migrations
npm run db:seed       # Seed with James Whitfield + Villa Punta Mita
npm run db:reset      # Reset DB and re-seed
npm run db:studio     # Open Prisma Studio (visual DB browser)
```
