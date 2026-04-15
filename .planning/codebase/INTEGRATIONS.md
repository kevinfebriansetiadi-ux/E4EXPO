# External Integrations

**Analysis Date:** 2026-04-15

## APIs & External Services

**Google Generative AI (Gemini):**
- Service: Google Generative AI - AI-powered features for job matching, candidate scoring, and blind review
  - SDK/Client: `@google/genai` (v1.29.0)
  - Auth: Environment variable `GEMINI_API_KEY`
  - Setup: Key must be set in `.env.local` file
  - Frontend Access: Key passed to frontend via Vite's `process.env.GEMINI_API_KEY` via `define` config in `vite.config.js` (line 14)

**Fonts/CDN:**
- Google Fonts API - Typography resources
  - Fonts imported: Inter (wght 400, 500, 600), Manrope (wght 700, 800, 900)
  - URL: `https://fonts.googleapis.com/css2?family=...`
  - Integration: CSS @import in `src/index.css`

**Image Hosting:**
- Google Cloud Storage / Aida Public (presumed)
  - Images referenced: Profile avatars, company logos
  - URLs: `https://lh3.googleusercontent.com/aida-public/...`
  - Used in: `src/components/Layout.jsx`, `src/pages/Home.jsx`, `src/pages/JobDetail.jsx`, `src/pages/Profile.jsx`, `src/pages/RecruiterDashboard.jsx`
  - Access method: Public URLs embedded directly in component images

## Data Storage

**Databases:**
- Not detected - Currently appears to be a frontend-only demonstration application
- No ORM or database client dependencies present
- No database configuration files found

**File Storage:**
- Not actively used - Application does not manage file uploads
- Images are externally hosted via Google Cloud Storage URLs

**Caching:**
- None detected - No caching library in dependencies
- Browser-level caching only (via HTTP cache headers)

## Authentication & Identity

**Auth Provider:**
- Not fully implemented - Current demonstration uses placeholder authentication
- References to user profiles present in UI (`src/components/Layout.jsx` - user profile sections)
- No OAuth/authentication SDK integrated yet

## Monitoring & Observability

**Error Tracking:**
- Not detected - No error tracking service integrated

**Logs:**
- Browser console only - Uses standard JavaScript `console` methods for debugging
- Vite HMR logging for development

## CI/CD & Deployment

**Hosting:**
- Not configured - Ready for deployment to static hosting (Vercel, Netlify, GitHub Pages, etc.)

**CI Pipeline:**
- Not detected - No CI configuration files present (no GitHub Actions, GitLab CI, etc.)

## Environment Configuration

**Required env vars:**
- `GEMINI_API_KEY` - Google Generative AI API key (critical for Gemini-powered features)

**Optional env vars:**
- `DISABLE_HMR` - Set to `'true'` to disable Hot Module Replacement (for AI Studio compatibility)

**Secrets location:**
- `.env.local` - Local development file (gitignored, not in repository)
- Should contain: `GEMINI_API_KEY=[your-key-here]`

## Webhooks & Callbacks

**Incoming:**
- None detected

**Outgoing:**
- None detected - Application currently does not send webhooks to external services

---

*Integration audit: 2026-04-15*
