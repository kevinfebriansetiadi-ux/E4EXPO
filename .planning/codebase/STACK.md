# Technology Stack

**Analysis Date:** 2026-04-15

## Languages

**Primary:**
- JavaScript (ES6+) - Application logic, components, configuration
- JSX - React component rendering

## Runtime

**Environment:**
- Node.js - Server runtime (version not explicitly specified, likely 16+)

**Package Manager:**
- npm - Dependency management
- Lockfile: `package-lock.json` (present)

## Frameworks

**Core:**
- React 19.0.0 - UI library and component framework
- React Router DOM 7.14.1 - Client-side routing for multi-page navigation
- React DOM 19.0.0 - React rendering into DOM

**Build/Dev:**
- Vite 6.2.0 - Development server and build tool
- @vitejs/plugin-react 5.0.4 - Vite plugin for React Fast Refresh

**Styling:**
- Tailwind CSS 4.1.14 - Utility-first CSS framework
- @tailwindcss/vite 4.1.14 - Tailwind CSS Vite integration
- autoprefixer 10.4.21 - CSS vendor prefixing

**UI & Animations:**
- Lucide React 0.546.0 - Icon library component set
- Motion 12.23.24 - Animation and motion library

## Key Dependencies

**Critical:**
- @google/genai 1.29.0 - Google Generative AI SDK for Gemini API integration
  - Configured via `GEMINI_API_KEY` environment variable
  - Passed to frontend via Vite defineConfig in `vite.config.js`
  - Used for AI-powered features (scoring, matching, ranking)

**Utilities:**
- express 4.21.2 - Backend framework (dependency present but not actively used in current frontend codebase)
- dotenv 17.2.3 - Environment variable loading from `.env*` files

## Configuration

**Environment:**
- `.env.local` - Required environment file
  - `GEMINI_API_KEY` - Google Generative AI API key (must be set manually)
  - File is gitignored via `.gitignore` pattern `.env*` with exception for `.env.example`

**Build:**
- `vite.config.js` - Vite configuration
  - React plugin enabled for Fast Refresh
  - Tailwind CSS via `@tailwindcss/vite` plugin
  - Path alias: `@` resolves to project root
  - Environment variable injection for `GEMINI_API_KEY`
  - HMR (Hot Module Replacement) can be disabled via `DISABLE_HMR` env var (for AI Studio compatibility)

**Development Server:**
- Runs on `localhost:3000` with `--host=0.0.0.0` for network access
- Hot Module Replacement enabled (unless disabled via `DISABLE_HMR=true`)

## Platform Requirements

**Development:**
- Node.js (required)
- npm (bundled with Node.js)
- Vite dev server runs on port 3000
- Required API key for Gemini services

**Production:**
- Static file hosting capability (Vite outputs to `dist/` directory)
- Requires `GEMINI_API_KEY` environment variable for Gemini features
- Browser with ES6+ JavaScript support

## Scripts

**Available npm scripts:**
- `npm run dev` - Start Vite dev server on port 3000, accessible on `0.0.0.0`
- `npm run build` - Build production bundle to `dist/` directory
- `npm run preview` - Preview production build locally
- `npm run clean` - Remove `dist/` build directory

---

*Stack analysis: 2026-04-15*
