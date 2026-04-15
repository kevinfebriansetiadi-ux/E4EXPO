# Coding Conventions

**Analysis Date:** 2026-04-15

## Naming Patterns

**Files:**
- React components: PascalCase with `.jsx` extension (e.g., `Home.jsx`, `Layout.jsx`, `JobDetail.jsx`)
- CSS files: lowercase with `.css` extension (e.g., `index.css`)
- All page components use full descriptive names (no abbreviations)

**Functions:**
- React functional components: PascalCase (e.g., `export default function Home()`, `export default function Layout()`)
- Arrow functions within components: camelCase
- Event handlers use camelCase (e.g., `onClick`, `hover:text-primary`)

**Variables:**
- State variables and props: camelCase (not used heavily - functional components with no hooks)
- CSS class names: kebab-case via Tailwind classes
- Color token variables in CSS: kebab-case (e.g., `--color-surface-bright`, `--color-on-error`)

**Types:**
- All components are JSX without TypeScript
- No explicit type definitions

## Code Style

**Formatting:**
- No linter or formatter configuration found (no `.eslintrc`, `.prettierrc` files)
- 2-space indentation (observed in files)
- Single quotes for JSX attributes are not used; double quotes preferred
- Template literals not commonly used (prefer simple string concatenation)

**Linting:**
- No linting configuration detected
- No explicit styling rules enforced

## Import Organization

**Order:**
1. React and React-related imports at top (e.g., `import React from 'react'`)
2. Third-party library imports (react-router-dom, lucide-react, etc.)
3. Local component/page imports

**Path Aliases:**
- Vite alias configured in `vite.config.js`: `@` points to project root
- Not heavily used in current code; imports use relative paths instead
- Potential for use in future features

**Example pattern from `src/App.jsx`:**
```javascript
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
```

## Error Handling

**Patterns:**
- No error boundaries or error handling patterns detected in components
- No try-catch blocks in current code
- Components assume data is available (no null checks or fallback states)
- No error logging mechanism

## Logging

**Framework:** None detected

**Patterns:**
- No console logging observed in components
- No structured logging framework (Winston, Pino, etc.)
- Debug comments appear in `vite.config.js` only

## Comments

**When to Comment:**
- Minimal comments in codebase
- Only configuration comments in `vite.config.js` explaining HMR behavior
- Component code is self-documenting through naming

**JSDoc/TSDoc:**
- Not used (JavaScript, not TypeScript)

## Function Design

**Size:** 
- Component functions are large (200+ lines common)
- Inline JSX for complex UI layouts
- No extracted utility functions for repeated patterns

**Parameters:**
- React components use destructuring for props (e.g., `function Profile()`, `function Layout({ children })`)
- Event handlers receive standard React event objects

**Return Values:**
- All components return JSX
- Single root element per component (sometimes wrapped in fragments or divs)

## Module Design

**Exports:**
- All components use `export default` pattern
- Example: `export default function Home() { ... }`

**Barrel Files:**
- Not used (no `index.js` re-exports)
- Components imported directly from their file paths

## Tailwind CSS Conventions

**Utility Classes:**
- Extensive use of Tailwind for all styling
- Design tokens implemented as custom CSS variables in `@theme` block
- Color names follow Material Design 3 spec (primary, secondary, tertiary, surface variants)
- Custom classes defined in `index.css` for complex effects:
  - `.glass-nav` - frosted glass effect with backdrop blur
  - `.ghost-border` - subtle border with opacity
  - `.hero-gradient` - linear gradient background
  - `.ambient-shadow` - soft shadow effect

**Pattern examples from components:**
- Responsive classes: `md:flex-row`, `lg:col-span-8`, `hidden md:block`
- States: `hover:bg-primary`, `active:scale-95`, `group-hover:translate-x-1`
- Spacing: `px-6`, `py-3`, `gap-4`, `mt-auto`, `space-y-4`
- Typography: `font-headline`, `font-body`, `text-sm`, `font-bold`, `font-black`

## Structure & Organization

**Component Nesting:**
- No component composition utilities
- Inline styles through Tailwind classes
- Complex sections broken into semantic HTML (`<section>`, `<aside>`, `<header>`, `<footer>`)

**Props Pattern:**
- Minimal prop usage
- `Layout` component uses `children` prop for content
- No prop drilling detected (single-level mostly)

## Consistent Patterns Across Codebase

**Typography:**
- `.font-headline` used for titles (Manrope font family)
- `.font-label` used for labels and metadata
- `.font-body` or default for paragraphs (Inter font family)

**Colors:**
- Primary theme color: `#0040a1` (blue)
- Secondary: `#1b6d24` (green)
- Tertiary: `#5400cc` (purple)
- All accessed via CSS variable tokens in Tailwind config

**Spacing & Layout:**
- Consistent use of `max-w-6xl` or `max-w-7xl` for page containers
- Grid layouts prefer `grid-cols-1` mobile-first with `md:` and `lg:` breakpoints
- Gap values consistently use Tailwind scale (2, 3, 4, 6, 8)

**Interactive Elements:**
- All buttons follow pattern: `px-6 py-3 rounded-lg font-bold hover:opacity-90 transition-all`
- Links use `text-primary` with `hover:text-blue-600`
- Inputs: `bg-surface-container-low border-none rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary`

---

*Convention analysis: 2026-04-15*
