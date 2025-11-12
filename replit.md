# Quantum Computing Explorer

## Overview

An interactive educational web application that demonstrates quantum computing concepts through hands-on simulations. Built with React and Express, this platform allows users to explore quantum phenomena like superposition, entanglement, and quantum circuits through visual demonstrations powered by a custom quantum simulator.

The application serves as a learning tool for those curious about quantum computing, presenting complex concepts in an accessible, interactive format. Users can build quantum circuits, observe superposition behavior, and experiment with quantum entanglement through real-time visualizations.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server, providing fast HMR (Hot Module Replacement)
- Wouter for lightweight client-side routing
- Single-page application (SPA) architecture with client-side rendering

**UI Component System**
- Shadcn/ui component library (New York style variant) for consistent, accessible UI components
- Radix UI primitives as the foundation for complex interactive elements
- Tailwind CSS for utility-first styling with custom design tokens
- Design system follows Material Design principles with a tech-forward aesthetic
- Typography: Inter for UI/body text, JetBrains Mono for code/quantum state notation

**State Management & Data Fetching**
- TanStack Query (React Query) for server state management, caching, and API requests
- React Hook Form with Zod resolvers for form validation
- Local component state using React hooks for UI-specific concerns

**Styling Approach**
- CSS variables for theming (light/dark mode support)
- Custom color palette with primary (purple), secondary, muted, and destructive variants
- Responsive design using Tailwind's breakpoint system (mobile-first approach)
- Custom hover and elevation effects for interactive elements

### Backend Architecture

**Server Framework**
- Express.js with TypeScript for the API server
- Custom middleware for request logging and JSON body parsing with raw body preservation
- Vite middleware integration in development for seamless HMR

**Quantum Simulation Engine**
- Custom quantum simulator implementation (`server/quantum.ts`)
- Supports fundamental quantum gates: Hadamard (H), Pauli-X/Y/Z, and CNOT
- Statevector simulation using complex number arithmetic
- Measurement simulation with probabilistic outcomes based on quantum state amplitudes
- Handles 2-qubit systems for demonstrating entanglement

**API Design**
- RESTful endpoints for quantum operations:
  - `/api/quantum/execute` - Execute custom quantum circuits
  - `/api/quantum/superposition` - Simulate superposition demonstrations
  - `/api/quantum/entanglement` - Simulate entanglement experiments
- Request validation using Zod schemas
- JSON request/response format with error handling

**Code Organization**
- Shared schema definitions (`shared/schema.ts`) used by both client and server
- Type-safe API contracts through shared TypeScript types
- Separation of concerns: routing, quantum logic, and storage in distinct modules

### Data Storage

**Current Implementation**
- In-memory storage pattern (`MemStorage` class) for session data
- No persistent database currently active (Drizzle ORM configured but not utilized)
- Stateless API design - each request is independent

**Database Configuration (Prepared but Inactive)**
- Drizzle ORM configured for PostgreSQL via `@neondatabase/serverless`
- Schema defined in `shared/schema.ts` for future persistence needs
- Migration system configured in `drizzle.config.ts`
- Environment-based database URL configuration

### External Dependencies

**Core Framework Dependencies**
- React 18 ecosystem: react, react-dom, react-router
- Express.js for server runtime
- Vite for build tooling and development experience

**UI Libraries**
- Radix UI component primitives (20+ components for dialogs, dropdowns, tooltips, etc.)
- Embla Carousel for carousel functionality
- Lucide React for icon system
- React Icons for additional icon sets

**Data & Form Management**
- TanStack Query v5 for async state management
- React Hook Form for form handling
- Zod for runtime type validation and schema definition
- date-fns for date manipulation

**Database & ORM (Configured)**
- Drizzle ORM for type-safe database queries
- @neondatabase/serverless for PostgreSQL connectivity
- connect-pg-simple for session storage (configured but unused)

**Styling & Utilities**
- Tailwind CSS for styling
- class-variance-authority for component variant management
- clsx and tailwind-merge for conditional class composition
- PostCSS with Autoprefixer for CSS processing

**Development Tools**
- TypeScript for static typing across the stack
- ESBuild for server bundling in production
- TSX for TypeScript execution in development
- Replit-specific plugins for enhanced development experience

**Design Decision Rationale**
- In-memory storage chosen for simplicity and educational focus (no user accounts needed)
- Custom quantum simulator avoids external API dependencies and provides immediate feedback
- Shared schema between client and server ensures type safety across the API boundary
- Component library approach (Shadcn/ui) provides flexibility while maintaining consistency
- Vite chosen over webpack for superior development experience and faster builds