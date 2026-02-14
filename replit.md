# Coastal Fence Rentals - Marketing Website

## Overview

This is a marketing website for **Coastal Fence Rentals**, a commercial temporary fence rental company. The site is built as a full-stack application with a React frontend and Express backend. It serves as a multi-page marketing site with pages for Home, About, Services, Testimonials, and Contact. The primary interactive feature is a quote request form that submits to a PostgreSQL database via an API endpoint.

The business serves contractors, event organizers, and property managers in coastal regions (primarily New Orleans, LA area), offering temporary fencing solutions for construction sites, events, and security perimeters.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight client-side router) with routes for `/`, `/about`, `/services`, `/testimonials`, `/contact`
- **Styling**: Tailwind CSS with CSS custom properties for theming. Brand colors are navy blue (`#1a2744`) as primary and wave blue (`#3a9fd4`) as secondary
- **UI Components**: shadcn/ui (new-york style) built on Radix UI primitives, located in `client/src/components/ui/`
- **Typography**: Montserrat (headings/display) and Open Sans (body text) loaded via Google Fonts
- **Animations**: Framer Motion for page transitions and scroll reveals
- **Forms**: react-hook-form with @hookform/resolvers for Zod schema validation
- **Data Fetching**: TanStack React Query for server state management
- **Icons**: Lucide React
- **Build Tool**: Vite with React plugin

### Backend Architecture
- **Runtime**: Node.js with Express 5
- **Language**: TypeScript, executed via `tsx` in development
- **API Design**: A shared route contract pattern in `shared/routes.ts` defines API endpoints with Zod input/output schemas, used by both client and server
- **Single API Endpoint**: `POST /api/quotes` — accepts quote request form data, validates with Zod, stores in database
- **Static Serving**: In production, serves the built Vite output from `dist/public/`; in development, uses Vite middleware with HMR
- **Build Process**: Custom build script (`script/build.ts`) that runs Vite for the client and esbuild for the server, outputting to `dist/`

### Data Storage
- **Database**: PostgreSQL (required, via `DATABASE_URL` environment variable)
- **ORM**: Drizzle ORM with `drizzle-zod` for automatic Zod schema generation from table definitions
- **Schema Location**: `shared/schema.ts` — defines `quoteRequests` table with fields: id, name, company, phone, email, jobsiteAddress, projectType, startDate, estimatedLength, message, createdAt
- **Migrations**: Managed via `drizzle-kit push` (schema push approach, not migration files)
- **Connection**: `pg` Pool via `server/db.ts`

### Shared Code Pattern
The `shared/` directory contains code used by both client and server:
- `shared/schema.ts` — Database table definitions and Zod validation schemas
- `shared/routes.ts` — API route contracts with paths, methods, input schemas, and response schemas

This ensures type safety and validation consistency across the full stack.

### Storage Layer
- `server/storage.ts` implements an `IStorage` interface with a `DatabaseStorage` class
- Currently only has `createQuoteRequest` method
- The interface pattern allows for easy extension or swapping of storage implementations

### Path Aliases
- `@/*` maps to `client/src/*`
- `@shared/*` maps to `shared/*`
- `@assets` maps to `attached_assets/`

### Key Design Decisions
1. **Shared schema validation**: Zod schemas are generated from Drizzle table definitions and shared between client and server, preventing schema drift
2. **No authentication**: This is a public marketing site; the only user interaction is submitting quote requests
3. **SPA with server rendering fallback**: All routes fall through to `index.html` for client-side routing
4. **Component-driven UI**: Extensive use of shadcn/ui component library for consistent, accessible UI elements

## External Dependencies

### Database
- **PostgreSQL**: Required. Connection string via `DATABASE_URL` environment variable. Used for storing quote request submissions.

### Key NPM Packages
- **drizzle-orm** + **drizzle-kit**: ORM and schema management for PostgreSQL
- **express**: HTTP server framework (v5)
- **@tanstack/react-query**: Server state management on the client
- **framer-motion**: Animation library for page transitions
- **react-hook-form** + **zod**: Form handling and validation
- **wouter**: Lightweight client-side routing
- **shadcn/ui** (Radix UI primitives): Accessible UI component library
- **connect-pg-simple**: PostgreSQL session store (available but may not be actively used yet)

### External Services
- **Google Fonts**: Montserrat, Open Sans, DM Sans, Fira Code, Geist Mono loaded via CDN
- No other third-party API integrations currently configured

### Development Tools
- **Vite**: Frontend build tool with HMR
- **esbuild**: Server bundling for production
- **tsx**: TypeScript execution for development
- **@replit/vite-plugin-runtime-error-modal**: Error overlay for development on Replit