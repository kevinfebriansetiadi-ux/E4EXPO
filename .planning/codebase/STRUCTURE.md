# Codebase Structure

**Analysis Date:** 2026-04-15

## Directory Layout

```
E4EXPO/
├── src/                       # Main application source code
│   ├── pages/                 # Page-level components (routed screens)
│   │   ├── Home.jsx           # Job discovery/listing page
│   │   ├── JobDetail.jsx      # Single job posting detail view
│   │   ├── Applications.jsx   # User applications tracking
│   │   ├── Profile.jsx        # User profile & CV management
│   │   └── RecruiterDashboard.jsx # Recruiter portal dashboard
│   ├── components/            # Reusable component modules
│   │   └── Layout.jsx         # Shared header/footer + recruiter sidebar
│   ├── App.jsx                # Router configuration & app root
│   ├── main.jsx               # Entry point, React DOM mount
│   └── index.css              # Global styles & Tailwind theme
├── index.html                 # HTML document root
├── vite.config.js             # Vite build configuration
├── package.json               # Dependencies & scripts
├── package-lock.json          # Dependency lock file
├── .planning/                 # Planning documents (generated)
├── .qodo/                     # Agent workflow configuration
└── .git/                      # Git repository
```

## Directory Purposes

**src/:**
- Purpose: All TypeScript/JSX application code
- Contains: React components, styling, routing logic
- Key files: `App.jsx` (routes), `main.jsx` (bootstrap), `index.css` (theme)

**src/pages/:**
- Purpose: Full-page route components implementing major features
- Contains: Feature-specific UI, embedded layout, hardcoded mock data
- Key files: `Home.jsx` (2.4k jobs listing), `Applications.jsx` (application tracking), `Profile.jsx` (user profile editor), `RecruiterDashboard.jsx` (recruiter management), `JobDetail.jsx` (job detail view)

**src/components/:**
- Purpose: Reusable component abstractions shared across pages
- Contains: Layout wrapper with conditional recruiter sidebar, headers, footers
- Key files: `Layout.jsx` (dual-mode layout system)

**index.html:**
- Purpose: HTML document shell for SPA
- Contains: Root div with id="root", Vite script loader
- Key: Entry point for all requests

**vite.config.js:**
- Purpose: Build configuration and development server setup
- Contains: React plugin, Tailwind CSS plugin, path aliases, HMR config

## Key File Locations

**Entry Points:**
- `index.html`: Browser requests this first (Vite serves it)
- `src/main.jsx`: JavaScript entry point executed by Vite
- `src/App.jsx`: React Router root, defines all routes

**Configuration:**
- `vite.config.js`: Build & dev server (React + Tailwind plugins, path aliases, HMR)
- `src/index.css`: Tailwind custom theme with Material Design 3 colors
- `package.json`: Dependencies (React 19, Vite 6.2, Tailwind 4.1, Lucide icons, React Router 7)

**Core Logic:**
- `src/App.jsx`: Route definitions (/, /job/:id, /applications, /profile, /recruiter)
- `src/components/Layout.jsx`: Conditional layout (recruiter sidebar + header on /recruiter/*, standard layout otherwise)

**Pages (Features):**
- `src/pages/Home.jsx`: Job discovery with search, filters, category grid, featured openings (256 lines)
- `src/pages/JobDetail.jsx`: Job detail with description, requirements, benefits, apply card (170 lines)
- `src/pages/Applications.jsx`: Application status tracking with progress bars and stats (200 lines)
- `src/pages/Profile.jsx`: Profile editor for personal info, CV, skills, experience timeline (194 lines)
- `src/pages/RecruiterDashboard.jsx`: Recruiter dashboard with job pipeline, candidate rankings table (286 lines)

**Styling:**
- `src/index.css`: Global Tailwind directives + custom theme variables (55 lines)

## Naming Conventions

**Files:**
- Pages: PascalCase, ends with `.jsx` (e.g., `Home.jsx`, `JobDetail.jsx`)
- Components: PascalCase, ends with `.jsx` (e.g., `Layout.jsx`)
- Config: camelCase (e.g., `vite.config.js`)

**Directories:**
- Functional: lowercase (e.g., `src/pages/`, `src/components/`)
- All directories are singular or plural based on content type

**Component Exports:**
- Default export: Arrow function or function declaration as default
- Pattern: `export default function ComponentName() { ... }`

**CSS Classes:**
- Tailwind utility-first approach (no custom CSS classes except global helpers)
- Custom helpers in `src/index.css`: `.glass-nav`, `.ghost-border`, `.hero-gradient`, `.ambient-shadow`

## Where to Add New Code

**New Feature (Page-Level):**
- Primary code: Create new file in `src/pages/` following PascalCase naming
- Add route in `src/App.jsx` with path and component
- Example: Add `src/pages/Messages.jsx`, then add `<Route path="/messages" element={<Messages />} />`
- Layout automatically wraps via App.jsx

**New Shared Component:**
- Implementation: Create in `src/components/` 
- Example: Add `src/components/JobCard.jsx` for reusable job listing card
- Import and use in page components

**Utilities/Helpers:**
- Shared helpers: Create in `src/utils/` (directory does not yet exist; create if needed)
- Example: `src/utils/formatting.js` for date/salary formatting
- Import as `import { formatSalary } from '@/src/utils/formatting.js'` using path alias

**Global Styles:**
- Update: Modify `src/index.css` for theme changes or new global helpers
- Tailwind config: Already built into CSS via `@import "tailwindcss"`
- Custom colors: Add to `@theme { }` block using `--color-*` variables

**Configuration:**
- Vite config: Modify `vite.config.js` for build/dev changes
- Environment: Set vars via `.env` file (GEMINI_API_KEY referenced in vite.config.js)

## Special Directories

**src/pages/:**
- Purpose: Route-mapped feature pages
- Generated: No (manually authored)
- Committed: Yes (all source code committed)
- Note: No sub-component extraction; each page is ~170-286 lines of monolithic JSX

**dist/:**
- Purpose: Build output directory (created by `vite build`)
- Generated: Yes (from src/)
- Committed: No (in .gitignore)

**.planning/codebase/:**
- Purpose: Analysis documents (ARCHITECTURE.md, STRUCTURE.md, etc.)
- Generated: Yes (by GSD mapper)
- Committed: Yes (guidance documents)

**.qodo/:**
- Purpose: Agent workflow definitions
- Generated: No (manually configured)
- Committed: Yes (workflow specs)

**node_modules/:**
- Purpose: Installed dependencies
- Generated: Yes (from package.json + package-lock.json)
- Committed: No (in .gitignore)

## Import Patterns

**Path Alias:**
- Configured in `vite.config.js`: `'@': path.resolve(__dirname, '.')`
- Usage: `import Layout from '@/src/components/Layout'`
- Resolves to project root, then relative path

**Standard Imports:**
- React: `import React from 'react'` or `import { useState } from 'react'` (destructured hooks)
- React Router: `import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'`
- Lucide: `import { Search, MapPin, Briefcase } from 'lucide-react'`
- Local components: `import Home from './pages/Home'` (relative) or `import Layout from '@/src/components/Layout'` (alias)

**Import Organization (Observed Pattern):**
1. React core imports
2. React ecosystem imports (Router, icons)
3. Lucide icon imports (grouped in destructured statement)
4. Local component imports

Example from `src/components/Layout.jsx`:
```jsx
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, MapPin, Briefcase, ... } from 'lucide-react';
```
