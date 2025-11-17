# Mongolian Inventory Management System

## Overview

This is a warehouse inventory management application built for Mongolian users. The system allows users to track products, manage inventory quantities, and process sales transactions. The interface is entirely in Mongolian (Cyrillic script) with support for adding, editing, searching, and selling products from inventory.

The application follows a modern full-stack architecture with a React frontend and Express backend, using Drizzle ORM for database operations. It emphasizes clarity and usability for data-heavy inventory operations, with a clean design inspired by productivity tools like Linear and Notion.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- **React 18** with TypeScript for type-safe component development
- **Vite** as the build tool and development server for fast HMR (Hot Module Replacement)
- **Wouter** for lightweight client-side routing (single-page application pattern)

**UI Component Library**
- **shadcn/ui** component system based on Radix UI primitives
- **Tailwind CSS** for utility-first styling with custom design tokens
- Components follow the "New York" style variant from shadcn/ui
- Custom color system with CSS variables for theming support

**State Management**
- **TanStack Query (React Query)** for server state management and caching
- Query configuration disables automatic refetching (manual invalidation pattern)
- **React Hook Form** with Zod resolver for form validation and state

**Typography & Internationalization**
- **Noto Sans** font family via Google Fonts for excellent Cyrillic/Mongolian character support
- All UI text hardcoded in Mongolian language
- Tabular number formatting for consistent price/quantity alignment

**Design System**
- Custom spacing primitives: 2, 4, 6, 8 unit system
- Neutral base color scheme with custom border radii (.1875rem, .375rem, .5625rem)
- Elevation system using shadow utilities and opacity-based overlays
- Responsive breakpoint at 768px for mobile vs desktop layouts

### Backend Architecture

**Server Framework**
- **Express.js** server with TypeScript
- Middleware stack: JSON body parsing with raw body capture for webhooks
- Custom logging middleware for API request/response tracking
- CORS and session management ready (connect-pg-simple for session store)

**API Design**
- RESTful API endpoints under `/api` prefix
- Resource-based routing: `/api/products` with standard CRUD operations
- Validation using Zod schemas shared between frontend and backend
- Consistent error response format with Mongolian error messages

**Development Setup**
- Hot reload in development using `tsx` for TypeScript execution
- Production build uses `esbuild` for server bundling
- Vite dev middleware integrated into Express for SPA serving
- Runtime error overlay plugin for development debugging

### Data Storage

**Database**
- **PostgreSQL** via Neon serverless driver (`@neondatabase/serverless`)
- Connection pooling handled by Neon's serverless implementation
- Database URL provided via `DATABASE_URL` environment variable

**ORM & Schema Management**
- **Drizzle ORM** for type-safe database queries
- Schema-first approach with shared TypeScript types
- Migration directory: `./migrations`
- Schema definition: `./shared/schema.ts`

**Data Model**
- **Products table** with fields:
  - `id`: UUID primary key (auto-generated)
  - `name`: Product name (text, required)
  - `price`: Integer price in base currency units (default 0)
  - `initialQuantity`: Starting inventory count (integer, required)
  - `currentQuantity`: Real-time inventory level (integer, required)
- Shared Zod validation schemas derived from Drizzle schema using `drizzle-zod`

**Fallback Storage**
- In-memory storage implementation (`MemStorage` class) for development/testing
- Maintains insertion order tracking for consistent product listing
- Implements same interface (`IStorage`) as database layer for easy swapping

### External Dependencies

**UI Component Libraries**
- **Radix UI** primitives: 20+ component packages for accessible, unstyled UI primitives (dialogs, dropdowns, tooltips, etc.)
- **class-variance-authority** for component variant management
- **cmdk** for command palette functionality
- **embla-carousel-react** for carousel/slider components
- **lucide-react** for icon system

**Form & Validation**
- **react-hook-form** for performant form state management
- **@hookform/resolvers** for Zod schema integration
- **zod** for runtime type validation and schema definition
- **drizzle-zod** for generating Zod schemas from Drizzle tables

**Utilities**
- **clsx** and **tailwind-merge** for conditional className composition
- **date-fns** for date manipulation and formatting
- **nanoid** for unique ID generation

**Development Tools**
- **Replit-specific plugins**: Cartographer, dev banner, runtime error modal
- **PostCSS** with Autoprefixer for CSS processing
- **TypeScript** with strict mode enabled across entire codebase

**Database & Session**
- **@neondatabase/serverless** for PostgreSQL connections
- **drizzle-orm** for database operations
- **drizzle-kit** for schema migrations and management
- **connect-pg-simple** for PostgreSQL-backed session storage

**Path Aliases**
- `@/*` maps to `./client/src/*` for frontend imports
- `@shared/*` maps to `./shared/*` for shared types/schemas
- `@assets/*` maps to `./attached_assets/*` for static assets