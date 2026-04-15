# Architecture

**Analysis Date:** 2026-04-15

## Pattern Overview

**Overall:** Multi-role SPA (Single Page Application) with route-based feature separation and dual UI paradigms

**Key Characteristics:**
- Client-side routing with React Router for navigation between major user flows
- Two distinct layout systems: candidate-facing (job search/applications) and recruiter-facing (dashboard/management)
- Page-level component organization with embedded logic and styling
- Material Design 3 color system via Tailwind CSS custom theme
- Vite-based build with React 19 and TailwindCSS 4 for styling

## Layers

**Presentation Layer (UI Components):**
- Purpose: Render user interfaces for job discovery, applications, profiles, and recruitment management
- Location: `src/pages/` (page-level components), `src/components/` (shared layout)
- Contains: React functional components, JSX markup, Tailwind classes, Lucide icon usage
- Depends on: React Router for navigation, Layout for consistent header/footer, Lucide React for icons
- Used by: Main application routing through `src/App.jsx`

**Routing Layer:**
- Purpose: Map URL paths to page components and manage navigation context
- Location: `src/App.jsx`
- Contains: React Router BrowserRouter setup, Route definitions, path-to-component mappings
- Depends on: React Router DOM v7, page components from `src/pages/`
- Used by: Main application entry point (`src/main.jsx`)

**Layout/Template Layer:**
- Purpose: Provide consistent header, navigation, and footer across both candidate and recruiter experiences
- Location: `src/components/Layout.jsx`
- Contains: Conditional rendering for recruiter vs. candidate layouts, header navigation, sidebar for recruiters, footer
- Depends on: React Router hooks (useLocation), Lucide icons
- Used by: All page components wrapped by Layout in App.jsx

**Bootstrap Layer:**
- Purpose: Initialize React application and mount root component
- Location: `src/main.jsx`
- Contains: createRoot, React StrictMode, App component import, CSS import
- Depends on: React 19, App component
- Used by: Entry point referenced in `index.html`

## Data Flow

**Job Discovery Flow:**

1. User loads `/` (Home page)
2. Home.jsx renders job listing UI with search/filter inputs
3. Click "View Details" → Navigate to `/job/:id` (JobDetail.jsx)
4. JobDetail shows full job posting with application card
5. Click "Apply with 1-Click" → Triggers application submission (UI-only mock)

**Application Tracking Flow:**

1. User navigates to `/applications` (Applications.jsx)
2. Page displays stats cards and list of submitted applications
3. Each application card shows status (Screening, Interview, etc.) and selection progress
4. Click "Schedule Call" or "Details" → Actions (UI-only mock)

**Profile Management Flow:**

1. User navigates to `/profile` (Profile.jsx)
2. Profile form displays personal info, CV upload, skills, and experience
3. User edits fields and saves (UI-only mock)
4. AI status watcher section provides recommendations

**Recruiter Dashboard Flow:**

1. User navigates to `/recruiter` (RecruiterDashboard.jsx)
2. Layout switches to recruiter-specific sidebar and header via Layout.jsx conditional render
3. Dashboard shows job pipeline, active postings, and candidate rankings
4. Recruiter can filter, export, view CV, edit candidate status (UI-only mock)

**State Management:**

- No centralized state management; all state is implicit in rendered UI
- Component-level data is hardcoded mock data (no API calls implemented)
- Navigation state managed by React Router (pathname accessible via useLocation hook)

## Key Abstractions

**Page Component Pattern:**
- Purpose: Self-contained feature modules with all UI, layout, and logic
- Examples: `src/pages/Home.jsx`, `src/pages/Applications.jsx`, `src/pages/Profile.jsx`, `src/pages/RecruiterDashboard.jsx`, `src/pages/JobDetail.jsx`
- Pattern: Functional components exporting main layout; no child component extraction

**Layout Abstraction:**
- Purpose: Shared header/footer structure with conditional recruiter sidebar
- Examples: `src/components/Layout.jsx`
- Pattern: Wraps all page content; uses useLocation to determine display variant

**Icon Abstraction:**
- Purpose: Consistent iconography across UI
- Examples: Lucide React library imported in every component for Search, MapPin, Briefcase, Users, Zap, etc.
- Pattern: Direct ESM import and inline JSX usage

**Styling Abstraction:**
- Purpose: Material Design 3 color tokens via Tailwind custom theme
- Examples: `src/index.css` defines custom Tailwind theme with color variables
- Pattern: Utility-first Tailwind classes referencing custom color names (primary, secondary, tertiary, surface-container-lowest, etc.)

## Entry Points

**Primary Web Entry:**
- Location: `src/main.jsx`
- Triggers: HTML page load references `index.html` which loads this script
- Responsibilities: Mounts React app to DOM, applies global CSS, initializes Router

**Router Root:**
- Location: `src/App.jsx`
- Triggers: Called by main.jsx
- Responsibilities: Defines all routes, wraps content in Router context

**Layout Dispatcher:**
- Location: `src/components/Layout.jsx`
- Triggers: Renders in App.jsx around all Route content
- Responsibilities: Determines layout variant (recruiter vs. candidate), renders conditional sidebars/headers

**HTML Document:**
- Location: `index.html`
- Triggers: Browser initial request
- Responsibilities: Defines root div, references Vite entry script

## Error Handling

**Strategy:** No explicit error handling implemented; UI assumes success state

**Patterns:**
- No try-catch blocks in component code
- No error boundary components
- No error state management
- All API/action handlers are mock UI handlers with no network calls

## Cross-Cutting Concerns

**Logging:** Not implemented; no console logging patterns observed

**Validation:** Not implemented; form inputs render with default values, no validation logic

**Authentication:** Not implemented; layout conditionally renders recruiter content based on route pathname only (no auth check)
