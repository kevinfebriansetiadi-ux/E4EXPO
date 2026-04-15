# Testing Patterns

**Analysis Date:** 2026-04-15

## Test Framework

**Runner:**
- Not detected
- No test files found in codebase
- No Jest, Vitest, or other test framework configured

**Assertion Library:**
- Not detected

**Run Commands:**
```bash
npm run dev              # Start development server
npm run build            # Build for production
npm run preview          # Preview production build
npm run clean            # Remove dist directory
```

## Test File Organization

**Location:**
- No test files detected (no `*.test.*` or `*.spec.*` files found)

**Naming:**
- Not applicable - no testing framework in use

**Structure:**
- Not applicable - no testing framework in use

## Test Structure

**Suite Organization:**
- Not applicable - no tests present

**Patterns:**
- Not applicable - no testing patterns established

## Mocking

**Framework:**
- Not applicable - no tests present

**Patterns:**
- Not applicable - no mocking framework configured

**What to Mock:**
- Not applicable

**What NOT to Mock:**
- Not applicable

## Fixtures and Factories

**Test Data:**
- Not applicable - no test data patterns

**Location:**
- Not applicable

## Coverage

**Requirements:**
- No coverage requirements enforced
- No coverage tools configured

**View Coverage:**
- Not applicable

## Test Types

**Unit Tests:**
- Not implemented

**Integration Tests:**
- Not implemented

**E2E Tests:**
- Framework: Not used
- No end-to-end test infrastructure

## Current Testing Gap

**What's Missing:**
- No testing framework (Jest, Vitest) configured
- No test files for components in `src/components/` or `src/pages/`
- No integration tests for router-based navigation
- No API/integration tests for external services
- No end-to-end tests for user workflows
- No component snapshot tests
- No accessibility tests

**Untested Areas:**
- All React components: `Layout.jsx`, `Home.jsx`, `JobDetail.jsx`, `Applications.jsx`, `Profile.jsx`, `RecruiterDashboard.jsx`
- Route transitions and navigation
- User interactions (form submissions, button clicks, filtering)
- Conditional rendering logic
- Responsive design across breakpoints
- Google Gemini AI integration (imported via `@google/genai` in `package.json`)

**Priority for Implementation:**
1. Unit tests for page components (quick feedback)
2. Integration tests for router and navigation
3. Component interaction tests for user workflows
4. E2E tests for critical user paths

## Recommended Testing Setup

**To implement testing, add:**

1. Test framework (recommended: Vitest for Vite projects):
```json
{
  "devDependencies": {
    "vitest": "^latest",
    "@testing-library/react": "^latest",
    "@testing-library/jest-dom": "^latest"
  }
}
```

2. Create `vitest.config.js`:
```javascript
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.js',
  },
});
```

3. Test file location pattern:
- Create `src/test/` directory for shared setup files
- Co-locate tests with components: `Home.test.jsx` next to `Home.jsx`

4. Suggested test suite structure:
```javascript
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Home from './Home';

describe('Home component', () => {
  it('renders hero section with title', () => {
    render(<Home />);
    expect(screen.getByText(/Apply once/i)).toBeInTheDocument();
  });
});
```

---

*Testing analysis: 2026-04-15*
