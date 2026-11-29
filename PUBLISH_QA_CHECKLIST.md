# Peach Cars - Publish QA Checklist

## 📋 Overview
This checklist ensures a smooth, reliable production deployment for the Peach Cars Next.js application.

---

## ☁️ Recommended Cloud Platform: **Vercel**

| Platform | Pros | Cons | Best For |
|----------|------|------|----------|
| **Vercel** (Recommended) | Native Next.js support, zero-config, edge functions, preview deployments, analytics | Vendor lock-in, pricing at scale | **Primary choice** - built for Next.js |
| **Firebase App Hosting** | Google Cloud integration, serverless, generous free tier | Less Next.js-specific optimization | If already invested in Firebase ecosystem |
| **Docker + Cloud Run / AWS ECS / GCP Cloud Run** | Full control, portable, cost-effective at scale | More DevOps overhead | Enterprise / multi-cloud requirements |
| **Netlify** | Good Next.js support, form handling, edge functions | Slightly less optimized for App Router | Alternative to Vercel |

**Decision**: Use **Vercel** (as documented in README). Connect GitHub repo → auto-deploys on push to main.

---

## ✅ Pre-Deployment Checklist

### Code Quality
- [ ] **TypeScript compiles**: `npx tsc --noEmit` passes with zero errors
- [ ] **Linting passes**: `npm run lint` passes with zero warnings/errors
- [ ] **Build succeeds**: `npm run build` completes without errors
- [ ] **No console.log/debugger** in production code (grep for `console.log`, `debugger`)
- [ ] **No TODO/FIXME** in critical paths (or documented in issue tracker)
- [ ] **Dependencies audited**: `npm audit` - no critical/high vulnerabilities

### Environment Variables
- [ ] All required vars documented in `.env.example`
- [ ] Production values set in Vercel dashboard:
  - [ ] `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` (prod key)
  - [ ] `CLERK_SECRET_KEY` (prod key)
  - [ ] `NEXT_PUBLIC_CLERK_SIGN_IN_URL`
  - [ ] `NEXT_PUBLIC_CLERK_SIGN_UP_URL`
  - [ ] `NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL`
  - [ ] `NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL`
  - [ ] `NEXT_PUBLIC_SANITY_PROJECT_ID`
  - [ ] `NEXT_PUBLIC_SANITY_DATASET` (production)
  - [ ] `SANITY_API_TOKEN` (with write permissions for webhooks)
  - [ ] `NEXT_PUBLIC_SITE_URL` (e.g., `https://peachcars.com`)
- [ ] No secrets committed to git (check `.gitignore` includes `.env.local`, `.env.production`)

### Sanity CMS
- [ ] Production dataset configured (`production`)
- [ ] API token has correct permissions (read + write for webhooks)
- [ ] CORS origins include production domain
- [ ] Webhooks configured for revalidation (if using ISR)
- [ ] Image CDN domains allowed in `next.config.ts`
- [ ] Schema changes deployed to production dataset

### Clerk Authentication
- [ ] Production instance created (separate from development)
- [ ] Allowed redirect URLs include production domain
- [ ] Social providers configured for production (Google, etc.)
- [ ] Email/SMS templates customized for brand
- [ ] Session settings reviewed (JWT lifetime, etc.)
- [ ] Organization settings if using B2B features

### Next.js Configuration
- [ ] `next.config.ts` optimized for production:
  - [ ] Image domains configured (Sanity CDN, etc.)
  - [ ] Font optimization enabled
  - [ ] Compression enabled
  - [ ] Security headers configured (CSP, HSTS, etc.)
- [ ] `output: 'standalone'` if using Docker
- [ ] Middleware matcher covers all protected routes

### SEO & Metadata
- [ ] `robots.txt` allows production crawlers
- [ ] `sitemap.xml` generated (via `next-sitemap` postbuild)
- [ ] Open Graph / Twitter cards on all pages
- [ ] Canonical URLs configured
- [ ] Structured data (JSON-LD) for cars, blog posts, organization
- [ ] 404 page user-friendly with search link

### Performance
- [ ] Bundle size analyzed: `npm run build` → check `.next/analyze` or use `@next/bundle-analyzer`
- [ ] Images optimized (WebP/AVIF, proper sizes, lazy loading)
- [ ] Fonts optimized (`next/font` with `display: swap`)
- [ ] Static pages pre-rendered where possible (ISR/SSG)
- [ ] API routes cached appropriately

### Accessibility
- [ ] Semantic HTML structure
- [ ] Alt text on all images
- [ ] Focus states visible
- [ ] Color contrast ratios meet WCAG AA
- [ ] ARIA labels on interactive elements
- [ ] Keyboard navigation works everywhere

---

## 🚀 Deployment Checklist

### Vercel Setup
- [ ] Repository connected to Vercel project
- [ ] Framework preset: **Next.js** (auto-detected)
- [ ] Build command: `npm run build` (default)
- [ ] Output directory: `.next` (default)
- [ ] Install command: `npm install` (default)
- [ ] Environment variables added in Vercel dashboard
- [ ] Custom domain configured (if applicable)
- [ ] SSL certificate auto-provisioned

### Pre-Deploy Verification
- [ ] Preview deployment created (auto on PR)
- [ ] Preview URL tested end-to-end
- [ ] All critical user flows work:
  - [ ] Home page loads
  - [ ] Cars listing with filters
  - [ ] Car detail page
  - [ ] Sign up / Sign in
  - [ ] Reserve flow (auth-gated)
  - [ ] Wishlist (persists)
  - [ ] Blog listing & detail
  - [ ] Service center page
  - [ ] Contact form
- [ ] Mobile responsive test (Chrome DevTools device toolbar)
- [ ] Cross-browser check (Chrome, Safari, Firefox)

### Go Live
- [ ] Merge to `main` branch
- [ ] Production deployment triggered
- [ ] Production URL accessible
- [ ] DNS propagated (if custom domain)
- [ ] SSL certificate valid

---

## 🔍 Post-Deployment Verification

### Functional Testing (Production)
- [ ] **Home page**: Hero, featured cars, brands, stats load
- [ ] **Cars listing**: Filters (brand, status, body style), search, pagination
- [ ] **Car detail**: Gallery, specs, reserve button, related cars
- [ ] **Authentication**: Sign up, sign in, password reset, protected routes
- [ ] **Reserve flow**: Authenticated user can reserve, unauth redirected to login
- [ ] **Wishlist**: Add/remove persists across sessions
- [ ] **Blog**: Listing, detail pages, SEO metadata
- [ ] **Service center**: Content loads, schedule CTA works
- [ ] **Contact form**: Submission works, email received
- [ ] **Footer links**: Privacy, Terms, Social media links

### Performance Monitoring
- [ ] Core Web Vitals (LCP, INP, CLS) in good range
- [ ] Vercel Analytics enabled
- [ ] Sanity CDN serving images fast
- [ ] Clerk auth response times acceptable
- [ ] No 5xx errors in Vercel logs

### Security
- [ ] Security headers present (check via `securityheaders.com`)
- [ ] CSP not blocking legitimate resources
- [ ] No sensitive data in client bundle
- [ ] Rate limiting on auth endpoints (Clerk handles)
- [ ] Sanity API token not exposed client-side

### Monitoring & Alerting
- [ ] Vercel deployment notifications configured (Slack/Email)
- [ ] Uptime monitoring (Vercel, Pingdom, UptimeRobot)
- [ ] Error tracking (Sentry recommended - add to project)
- [ ] Sanity usage monitoring
- [ ] Clerk usage monitoring

---

## 🔄 Rollback Plan

| Scenario | Action |
|----------|--------|
| Critical bug in production | `vercel rollback` to previous deployment |
| Database/CMS issue | Revert Sanity schema changes via history |
| Auth breaking | Check Clerk dashboard, revert config changes |
| Performance regression | Rollback deployment, analyze bundle |

**Rollback Command**:
```bash
vercel rollback [deployment-url] --token=$VERCEL_TOKEN
```

---

## 📦 Release Checklist Template

For each release, copy and fill:

```markdown
## Release vX.Y.Z - YYYY-MM-DD

### Changes
- [ ] Feature: ...
- [ ] Fix: ...
- [ ] Chore: ...

### Pre-Deploy
- [ ] TypeScript: PASS
- [ ] Lint: PASS
- [ ] Build: PASS
- [ ] Preview tested: PASS

### Deploy
- [ ] Merged to main: TIMESTAMP
- [ ] Production URL: https://...
- [ ] Smoke test: PASS

### Post-Deploy
- [ ] Analytics verified
- [ ] Error tracking clean
- [ ] Performance baseline recorded

### Notes
- Known issues:
- Follow-ups:
```

---

## 🛠 Useful Commands

```bash
# Local verification
npm run build           # Production build
npm run lint            # Lint check
npx tsc --noEmit        # Type check
npm audit               # Security audit

# Vercel CLI
vercel                  # Deploy preview
vercel --prod           # Deploy production
vercel ls               # List deployments
vercel rollback         # Rollback
vercel logs [url]       # View logs

# Sanity
npx sanity deploy       # Deploy studio
npx sanity graphql deploy # Deploy GraphQL API

# Bundle analysis
npm run build && npx @next/bundle-analyzer
```

---

## 📞 Emergency Contacts

| Service | Contact / Dashboard |
|---------|---------------------|
| Vercel | https://vercel.com/dashboard |
| Clerk | https://dashboard.clerk.com |
| Sanity | https://sanity.io/manage |
| Domain Registrar | [Your registrar] |
| Team Lead | [Name - Phone/Slack] |

---

## 📝 Notes

- **Staging**: Use Vercel Preview Deployments (auto on PR) for QA
- **Feature Flags**: Consider for gradual rollouts (Clerk, Sanity support)
- **Database Migrations**: Sanity handles schema evolution; use migrations for breaking changes
- **Cache Invalidation**: Sanity webhooks → Vercel revalidation tags for ISR

---

## 🔧 Bulk Data Operations

### Car Price Updates (Sanity CMS)

**Script**: `scripts/update-car-prices.ts`

**Prerequisites**:
- [ ] `SANITY_API_TOKEN` with **Editor** permissions (read + write) in `.env.development`
- [ ] CSV file with columns: `ID`, `Price (KES)` (e.g., `updated-cars-prices-export.csv`)
- [ ] `dotenv` package installed (`npm install dotenv`)

**Procedure**:
1. Prepare CSV with updated prices (must include `ID` and `Price (KES)` columns)
2. Ensure `.env.development` has valid Editor token
3. Run: `npx tsx scripts/update-car-prices.ts`
4. Verify: `npx tsx scripts/export-cars-csv.ts` → check `cars-export.csv`

**Features**:
- Loads env from `.env.development` automatically
- Retry logic (3 attempts) for network timeouts
- 30s request timeout
- Progress logging per car
- Summary at completion

**Troubleshooting**:
- **403 Insufficient permissions**: Token lacks write access → create Editor token in Sanity Manage → API → Tokens
- **ConnectTimeoutError**: Network issue → script retries automatically; re-run if needed
- **Module not found (dotenv)**: Run `npm install dotenv`

**Last bulk update**: 2026-11-29 — 23 cars updated successfully

---

*Last updated: 2026-11-29*
*Project: Peach Cars Ltd.*