# Online Shopping System

## Overview

ShopHub is a full-stack e-commerce platform built with a modern React frontend and Express backend. The application provides a complete shopping experience with product browsing, cart management, order processing, and admin functionality. It features a clean, trustworthy design inspired by leading e-commerce platforms like Shopify, Etsy, and Amazon, emphasizing product discovery and seamless checkout.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build Tools**
- React with TypeScript for type-safe component development
- Vite as the build tool and development server
- Wouter for lightweight client-side routing
- TanStack Query (React Query) for server state management and caching

**UI Component System**
- shadcn/ui component library with Radix UI primitives
- Tailwind CSS for utility-first styling with custom design tokens
- Class Variance Authority (CVA) for component variant management
- Support for light/dark themes with CSS variables

**Design System**
- Custom color palette defined in CSS variables for consistent theming
- Typography using Inter for UI elements and Plus Jakarta Sans for display text
- Responsive design with mobile-first approach
- Hover and active state elevation effects for interactive elements

### Backend Architecture

**Server Framework**
- Express.js with TypeScript for API endpoints
- Session-based authentication using express-session
- Custom middleware for authentication and authorization checks
- Request/response logging for debugging

**API Structure**
- RESTful API design with clear resource endpoints:
  - `/api/auth/*` - Authentication (register, login, logout)
  - `/api/products` - Product catalog operations
  - `/api/categories` - Category management
  - `/api/cart` - Shopping cart operations
  - `/api/orders` - Order processing
  - `/api/admin/*` - Admin-only operations

**Authentication & Authorization**
- bcryptjs for password hashing
- Session-based authentication with cookie storage
- Role-based access control (customer vs admin)
- Middleware functions `requireAuth` and `requireAdmin` for endpoint protection

### Data Layer

**Database & ORM**
- PostgreSQL as the primary database
- Drizzle ORM for type-safe database operations
- Schema definitions with validation using Zod
- Database connection pooling with node-postgres (pg)

**Database Schema**
- **customers** - User accounts with email, hashed password, name, and admin flag
- **categories** - Product categories with name, description, and image
- **products** - Product catalog with pricing, stock, ratings, and category relationships
- **cart_items** - Shopping cart with customer and product relationships
- **orders** - Order records with customer reference, total amount, and status
- **order_items** - Individual items within orders
- **payments** - Payment tracking linked to orders

**Data Access Pattern**
- Repository pattern implementation in `PostgresStorage` class
- Type-safe queries using Drizzle ORM's query builder
- Proper foreign key relationships and cascade deletes
- Transaction support for order processing

### State Management

**Client-Side State**
- React Context API for authentication state (`AuthProvider`)
- TanStack Query for server state, caching, and mutations
- Query invalidation strategy for data consistency after mutations
- Local state for UI components (modals, dropdowns, theme)

### Development Environment

**Development Setup**
- Vite dev server with HMR (Hot Module Replacement)
- TypeScript strict mode for type safety
- Path aliases for clean imports (`@/*`, `@shared/*`, `@assets/*`)
- Replit-specific plugins for error overlay and development banner

**Build Process**
- Vite builds the frontend React application
- esbuild bundles the backend Express server
- Separate output directories for client and server builds
- Environment-specific configurations for development vs production

## External Dependencies

### Core Technologies
- **PostgreSQL Database** - Primary data store (currently using Railway hosting)
- **Node.js Runtime** - Server execution environment
- **npm** - Package management

### Key Libraries

**Frontend**
- `react` & `react-dom` - UI framework
- `@tanstack/react-query` - Server state management
- `wouter` - Client-side routing
- `tailwindcss` - Utility-first CSS framework
- `@radix-ui/*` - Accessible UI component primitives
- `lucide-react` - Icon library
- `react-hook-form` - Form state management
- `zod` - Schema validation

**Backend**
- `express` - Web server framework
- `express-session` - Session management
- `drizzle-orm` - Database ORM
- `@neondatabase/serverless` - PostgreSQL driver
- `bcryptjs` - Password hashing
- `pg` - PostgreSQL client

**Development Tools**
- `vite` - Build tool and dev server
- `typescript` - Static type checking
- `tsx` - TypeScript execution for development
- `esbuild` - Fast JavaScript bundler
- `drizzle-kit` - Database migration tools

### Asset Management
- Images stored in `/attached_assets/generated_images/` directory
- Static asset serving through Vite in development
- Build-time asset optimization and bundling

### Session Storage
- In-memory session storage (development)
- Production should use `connect-pg-simple` for PostgreSQL session store
- Configurable session secret and cookie settings