---
phase: testing
title: "Testing Strategy — Website Refactor SLTECH"
description: "Testing approach, test cases, and quality assurance for SLTECH website rebuild"
feature: website-refactor
status: draft
created: 2026-02-22
---

# Testing Strategy — Website Refactor SLTECH

## Test Coverage Goals

- **Unit test coverage:** 100% for utility functions, hooks, API client
- **Component tests:** All critical UI components (Header, Footer, Forms, Cards)
- **Integration tests:** All API endpoints (CRUD + validation)
- **E2E tests:** 8 key user journeys covering all pages
- **Lighthouse:** ≥ 90 on all 4 categories (Performance, Accessibility, Best Practices, SEO)

## Unit Tests

### Utility Functions (`src/lib/`)

- [ ] `formatDate()` — Vietnamese date formatting
- [ ] `slugify()` — Vietnamese text to URL slug
- [ ] `truncateText()` — Excerpt generation
- [ ] `buildApiUrl()` — API URL construction with params
- [ ] `validatePhone()` — Vietnamese phone number validation
- [ ] `sanitizeHtml()` — XSS prevention

### Custom Hooks (`src/hooks/`)

- [ ] `useSolutions()` — fetches and caches solutions list
- [ ] `useSolution(slug)` — fetches single solution, handles loading/error
- [ ] `useProducts()` — category filtering
- [ ] `useProjects()` — pagination
- [ ] `useScrollAnimation()` — intersection observer triggers
- [ ] `useMediaQuery()` — responsive breakpoint detection

### API Client (`src/lib/api.ts`)

- [ ] Successful API call returns parsed data
- [ ] Network error throws with meaningful message
- [ ] 404 response handled gracefully
- [ ] Pagination params passed correctly

## Integration Tests

### API Endpoints (Workers)

- [ ] `GET /api/solutions` — returns all active solutions sorted
- [ ] `GET /api/solutions/:slug` — returns single solution or 404
- [ ] `GET /api/products` — returns products, optional category filter
- [ ] `GET /api/products/:slug` — returns product detail or 404
- [ ] `GET /api/product-categories` — returns all categories
- [ ] `GET /api/projects?page=1` — returns paginated projects
- [ ] `GET /api/projects/:slug` — returns project detail
- [ ] `GET /api/posts?page=1` — returns published posts only
- [ ] `GET /api/gallery` — returns albums with cover images
- [ ] `GET /api/gallery/:slug` — returns album images
- [ ] `GET /api/partners` — returns active partners
- [ ] `POST /api/contact` — validates input, saves to DB, sends email
- [ ] `POST /api/contact` — rate limiting (5/hour/IP)
- [ ] `POST /api/contact` — validation errors return 400 with messages
- [ ] Admin endpoints require API key authentication
- [ ] CORS headers correct for configured origin

## End-to-End Tests (Playwright)

### E2E-01: Home Page Load

- [ ] Page loads with hero slider visible
- [ ] Solution cards section renders 6 items
- [ ] Partner logos carousel visible
- [ ] Featured projects section loads
- [ ] No console errors

### E2E-02: Navigation Flow

- [ ] Click each nav item → correct page loads
- [ ] Mobile menu opens/closes correctly
- [ ] Dropdown menus work on hover (desktop) / tap (mobile)
- [ ] Logo click returns to home
- [ ] Breadcrumb navigation works

### E2E-03: Solutions Journey

- [ ] Solutions listing page shows 11 solutions
- [ ] Click solution card → detail page loads
- [ ] Solution detail has content, images, CTA
- [ ] Back navigation returns to listing

### E2E-04: Products Journey

- [ ] Products page loads with category sidebar
- [ ] Click category → filters products
- [ ] Product card click → detail page
- [ ] Product detail shows image gallery + specs

### E2E-05: Projects Journey

- [ ] Projects page shows project grid
- [ ] Pagination works (page 1 → page 2)
- [ ] Project click → detail page with images

### E2E-06: Contact Form

- [ ] Form renders all fields (company, phone, address, message)
- [ ] Submit empty form → validation errors shown
- [ ] Submit valid form → success message
- [ ] Phone field validates Vietnamese format

### E2E-07: Gallery Lightbox

- [ ] Gallery page shows album grid
- [ ] Click album → images load
- [ ] Lightbox opens on image click
- [ ] Navigation between images works
- [ ] Close lightbox returns to gallery

### E2E-08: Responsive Layout

- [ ] Desktop (1920px) — full nav, multi-column layouts
- [ ] Tablet (768px) — adjusted layouts
- [ ] Mobile (375px) — hamburger menu, single column
- [ ] Floating action bar visible on all sizes

## Test Data

### Fixtures

```typescript
// tests/fixtures/solutions.ts
export const mockSolutions = [
  {
    id: 1,
    slug: "he-thong-cctv-camera-quan-sat",
    title: "Hệ thống giám sát an ninh AI",
    description: "Camera CCTV tích hợp AI...",
    icon: "camera",
    is_active: true,
  },
  // ... 10 more solutions
];
```

### Seed Data

- 11 solutions with full content
- 7 product categories with 5-10 products each
- 20+ projects with images
- 8+ partner logos
- 5 gallery albums
- Site config (company info)

## Test Reporting & Coverage

### Commands

```bash
# Unit & component tests
pnpm test                    # Run all tests
pnpm test --coverage         # With coverage report
pnpm test --watch            # Watch mode

# E2E tests
pnpm test:e2e                # Run Playwright tests
pnpm test:e2e --ui           # With Playwright UI

# Lighthouse
pnpm lighthouse              # Run Lighthouse CI

# All tests
pnpm test:all                # Unit + Integration + E2E
```

### Coverage Thresholds (vitest.config.ts)

```typescript
coverage: {
  thresholds: {
    lines: 80,
    branches: 80,
    functions: 80,
    statements: 80,
  },
  include: ['src/lib/**', 'src/hooks/**', 'workers/src/**'],
}
```

## Manual Testing

### UI/UX Checklist

- [ ] All text is readable (contrast ratio ≥ 4.5:1)
- [ ] Images have proper alt text (Vietnamese)
- [ ] Forms show clear error/success states
- [ ] Loading states visible during data fetch
- [ ] Empty states handled (no content scenarios)
- [ ] 404 page is helpful with navigation options
- [ ] Scroll-to-top works on long pages
- [ ] Floating bar doesn't obstruct content on mobile

### Browser Compatibility

- [ ] Chrome 100+ (Windows, Mac, Android)
- [ ] Firefox 100+ (Windows, Mac)
- [ ] Safari 15+ (Mac, iOS)
- [ ] Edge 100+ (Windows)
- [ ] Samsung Internet 20+ (Android)

### Device Testing

- [ ] iPhone SE (375px)
- [ ] iPhone 14 (390px)
- [ ] iPad (768px)
- [ ] iPad Pro (1024px)
- [ ] Laptop (1366px)
- [ ] Desktop (1920px)
- [ ] Wide screen (2560px)

### Accessibility

- [ ] Tab navigation through all interactive elements
- [ ] Skip to content link works
- [ ] Screen reader reads page structure correctly
- [ ] Focus indicators visible
- [ ] Color is not the only means of conveying info
- [ ] Touch targets ≥ 44px on mobile

## Performance Testing

### Lighthouse Targets

| Metric         | Target  | Page      |
| -------------- | ------- | --------- |
| Performance    | ≥ 90    | Home      |
| Accessibility  | ≥ 90    | All pages |
| Best Practices | ≥ 90    | All pages |
| SEO            | ≥ 90    | All pages |
| FCP            | ≤ 1.5s  | Home      |
| LCP            | ≤ 2.5s  | Home      |
| CLS            | ≤ 0.1   | All pages |
| TBT            | ≤ 200ms | Home      |

### Load Testing

- Contact form API handles 50 concurrent requests
- Image loading doesn't block page render
- API response time ≤ 200ms (edge-deployed)

## Bug Tracking

### Severity Levels

- **P0 Critical:** Page doesn't load, data loss, security issue
- **P1 High:** Feature broken, wrong content, form not submitting
- **P2 Medium:** UI glitch, minor layout issue, slow loading
- **P3 Low:** Cosmetic issue, nice-to-have improvement

### Regression Strategy

- Run full E2E suite before each deployment
- Lighthouse CI in GitHub Actions
- Visual regression via Playwright screenshots (optional)
