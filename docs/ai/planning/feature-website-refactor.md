---
phase: planning
title: "Project Planning — Website Refactor SLTECH"
description: "Task breakdown, timeline, and risk management for SLTECH website rebuild"
feature: website-refactor
status: draft
created: 2026-02-22
---

# Project Planning & Task Breakdown — Website Refactor

## Milestones

- [x] **M1: Project Setup & Foundation** (Day 1-2) — ✅ COMPLETED
- [ ] **M1.5: Vercel Deployment Config** (Day 2) — NEW
- [ ] **M2: Core Pages & Layout** (Day 3-6)
- [ ] **M3: Backend API & Database** (Day 3-5, parallel)
- [ ] **M4: Content Migration** (Day 7-8)
- [ ] **M5: Advanced Features** (Day 9-11)
- [ ] **M6: Testing & Polish** (Day 12-14)
- [ ] **M7: Deployment & Go-Live** (Day 15)

## Task Breakdown

### Phase 1: Foundation (Day 1-2) — ✅ COMPLETED

- [x] **1.1** Initialize Vite + React + TypeScript project
- [x] **1.2** Configure TailwindCSS v4
- [x] **1.3** Install & configure shadcn/ui components
- [x] **1.4** Setup React Router v7 with route structure
- [x] **1.5** Configure ESLint + Prettier
- [x] **1.6** Setup project directory structure (components, pages, hooks, lib, types)
- [x] **1.7** Create base TypeScript interfaces/types
- [ ] **1.8** Configure Cloudflare Pages project (wrangler) — _deferred to Phase 5_
- [ ] **1.9** Setup Cloudflare D1 database + schema — _deferred to Phase 5_
- [ ] **1.10** Initialize Cloudflare Workers (Hono) project — _deferred to Phase 5_
- [ ] **1.11** Setup R2 bucket for media storage — _deferred to Phase 5_
- [ ] **1.12** Download & catalog all images from current WordPress site
- [x] **1.13** Create design tokens (colors, typography, spacing)

### Phase 1.5: Vercel Deployment Config (Day 2) — NEW

- [ ] **1.5.1** Tạo `vercel.json` với SPA rewrites, headers (cache, security), build config
- [ ] **1.5.2** Cấu hình build command và output directory cho Vercel
- [ ] **1.5.3** Thiết lập environment variables placeholder trên Vercel (VITE_API_URL, VITE_SITE_URL, v.v.)
- [ ] **1.5.4** Test build output tương thích với Vercel (pnpm build → dist/)
- [ ] **1.5.5** Kết nối GitHub repo với Vercel project (cần user thực hiện trên Vercel dashboard)
- [ ] **1.5.6** Verify preview deployment hoạt động

### Phase 2: Layout & Common Components (Day 3-4)

- [x] **2.1** Build `TopBar` component (email, working hours, phone) — ✅ done in Phase 1
- [x] **2.2** Build `Header` component with responsive nav + mobile hamburger menu — ✅ done in Phase 1
- [ ] **2.3** Build main navigation with dropdown menus (solutions, products)
- [x] **2.4** Build `Footer` component (company info, contact, map embed, product links, copyright) — ✅ done in Phase 1
- [x] **2.5** Build `FloatingBar` component (contact, call, portfolio download, scroll-to-top) — ✅ done in Phase 1
- [ ] **2.6** Build `PageHero` component with breadcrumb
- [x] **2.7** Build `Layout` wrapper component — ✅ done in Phase 1
- [ ] **2.8** Build reusable UI: `OptimizedImage`, `Carousel`, `Pagination`, `Breadcrumb`
- [x] **2.9** Build `LoadingSpinner` và skeleton loaders — ✅ done in Phase 1
- [x] **2.10** Setup scroll-to-top on route change — ✅ done in Phase 1
- [ ] **2.11** Implement responsive breakpoint system
- [ ] **2.12** Polish Header dropdown navigation (desktop mega-menu for solutions/products) — NEW
- [ ] **2.13** Polish Footer layout và refine responsive behavior — NEW
- [ ] **2.14** Add page transition animations (Framer Motion) — NEW

### Phase 3: Home Page (Day 4-5)

- [ ] **3.1** Build `HeroSlider` — full-width image slider with CTA
- [ ] **3.2** Build `SolutionCards` — 6 featured solutions grid with icons
- [ ] **3.3** Build `CompanyIntro` — about section with animated stats counter
- [ ] **3.4** Build `FeaturedProjects` — project showcase carousel
- [ ] **3.5** Build `PartnerLogos` — auto-scrolling partner logo carousel
- [ ] **3.6** Build `CTABanner` — call-to-action section
- [ ] **3.7** Compose Home page from all sections
- [ ] **3.8** Add scroll reveal animations (Framer Motion)

### Phase 4: Content Pages (Day 5-7)

- [ ] **4.1** Build About page (`/gioi-thieu`) — company info, legal, activities, team
- [ ] **4.2** Build Solutions listing page (`/giai-phap`) — grid of 11 solutions
- [ ] **4.3** Build Solution detail page (`/giai-phap/:slug`) — rich content + images
- [ ] **4.4** Build Products page (`/san-pham`) — category sidebar + product grid
- [ ] **4.5** Build Product detail page (`/san-pham/:slug`) — image gallery + specs
- [ ] **4.6** Build Projects listing page (`/du-an`) — grid with filter + pagination
- [ ] **4.7** Build Project detail page (`/du-an/:slug`) — images + description
- [ ] **4.8** Build Blog listing page (`/tin-tuc`) — post cards + sidebar + pagination
- [ ] **4.9** Build Blog post page (`/tin-tuc/:slug`) — full article
- [ ] **4.10** Build Gallery page (`/thu-vien`) — album grid with lightbox
- [ ] **4.11** Build Contact page (`/lien-he`) — map + form + company info
- [ ] **4.12** Build 404 Not Found page

### Phase 5: Backend API (Day 3-5, parallel)

- [ ] **5.1** Setup Hono app with CORS, error handling middleware
- [ ] **5.2** Create D1 schema and run migrations
- [ ] **5.3** Implement solutions CRUD API
- [ ] **5.4** Implement products & categories CRUD API
- [ ] **5.5** Implement projects CRUD API
- [ ] **5.6** Implement posts CRUD API
- [ ] **5.7** Implement gallery albums & images API
- [ ] **5.8** Implement partners API
- [ ] **5.9** Implement site config API
- [ ] **5.10** Implement contact form API + email notification (Resend)
- [ ] **5.11** Implement R2 image upload API
- [ ] **5.12** Add admin authentication middleware
- [ ] **5.13** Add rate limiting on contact form
- [ ] **5.14** Add response caching (KV)

### Phase 6: Content Migration (Day 7-8)

- [ ] **6.1** Upload all images to R2 (logo, project photos, partner logos, solution images)
- [ ] **6.2** Seed D1 with all 11 solutions data (content migrated from WordPress)
- [ ] **6.3** Seed D1 with all 7 product categories + products
- [ ] **6.4** Seed D1 with all 20+ projects
- [ ] **6.5** Seed D1 with partner data (8+ partners)
- [ ] **6.6** Seed D1 with gallery albums + images
- [ ] **6.7** Seed D1 with site config (company info, address, phone, etc.)
- [ ] **6.8** Verify all content parity with original website

### Phase 7: Advanced Features (Day 9-11)

- [ ] **7.1** SEO: React Helmet for dynamic meta tags per page
- [ ] **7.2** SEO: JSON-LD structured data (Organization, Products, BreadcrumbList)
- [ ] **7.3** SEO: Generate sitemap.xml + robots.txt
- [ ] **7.4** Performance: Image lazy loading with blur placeholder
- [ ] **7.5** Performance: Route-level code splitting (React.lazy)
- [ ] **7.6** Performance: Preload critical assets
- [ ] **7.7** Analytics: Integrate Cloudflare Web Analytics
- [ ] **7.8** UX: Page transition animations
- [ ] **7.9** UX: Dark mode toggle (optional)
- [ ] **7.10** A11y: Keyboard navigation, focus management, screen reader
- [ ] **7.11** PWA: Service worker for offline basic pages (optional)
- [ ] **7.12** Admin: Simple admin dashboard for content management (optional — phase 2)

### Phase 8: Testing & QA (Day 12-14)

- [ ] **8.1** Unit tests for utility functions and hooks (Vitest)
- [ ] **8.2** Component tests for critical UI components
- [ ] **8.3** Integration tests for API endpoints
- [ ] **8.4** E2E tests for critical user flows (Playwright)
- [ ] **8.5** Lighthouse audit — target ≥ 90 all categories
- [ ] **8.6** Cross-browser testing (Chrome, Firefox, Safari, Edge)
- [ ] **8.7** Mobile responsive testing (320px → 2560px)
- [ ] **8.8** Accessibility audit (axe-core)
- [ ] **8.9** Performance profiling and optimization
- [ ] **8.10** Content review — verify all Vietnamese text accuracy
- [ ] **8.11** Fix all identified bugs

### Phase 9: Deployment (Day 15)

- [ ] **9.1** Final Vercel production deployment (push to `main` branch)
- [ ] **9.2** Custom domain setup on Vercel (sltech.vn)
- [ ] **9.3** SSL certificate verification (auto by Vercel)
- [ ] **9.4** DNS migration (point domain to Vercel nameservers or CNAME)
- [ ] **9.5** Production smoke testing
- [ ] **9.6** Old WordPress site backup
- [ ] **9.7** Redirect rules for old URLs → new slugs (trong `vercel.json`)
- [ ] **9.8** Monitor for 24h post-launch
- [ ] **9.9** Setup Vercel Analytics / Speed Insights (optional) — NEW

> **User action required ở Phase 9:** Cần token Vercel, custom domain, và DNS của sltech.vn. Sẽ hướng dẫn chi tiết khi đến bước này.

## Dependencies

```mermaid
gantt
    title SLTECH Website Refactor Timeline
    dateFormat  X
    axisFormat Day %s

    section Foundation
    Project setup & config        :done, a1, 0, 1d
    Vercel deployment config      :active, a1b, after a1, 1d
    Image download & catalog      :a3, 1, 1d

    section Layout
    Common components             :b1, after a1b, 2d
    Home page sections            :b2, after b1, 2d

    section Content Pages
    About/Solutions/Products      :c1, after b1, 3d
    Projects/Blog/Gallery/Contact :c2, after c1, 2d

    section Backend
    API implementation (CF Workers):d1, after b1, 3d
    Content migration & seeding   :d2, after d1, 2d

    section Advanced
    SEO & Performance             :e1, after c2, 2d
    Analytics & A11y              :e2, after e1, 1d

    section QA
    Testing & Bug fixes           :f1, after e2, 3d

    section Deploy
    Vercel production deployment  :g1, after f1, 1d
```

## Timeline & Estimates

| Phase                   | Duration             | Effort    |
| ----------------------- | -------------------- | --------- |
| Foundation              | 2 days               | 16h       |
| Vercel Config           | 0.5 day              | 2h        |
| Layout & Components     | 2 days               | 16h       |
| Home Page               | 2 days               | 14h       |
| Content Pages (8 pages) | 3 days               | 24h       |
| Backend API             | 3 days               | 20h       |
| Content Migration       | 2 days               | 12h       |
| Advanced Features       | 3 days               | 18h       |
| Testing & QA            | 3 days               | 20h       |
| Deployment              | 1 day                | 6h        |
| **TOTAL**               | **~15 working days** | **~148h** |

## Risks & Mitigation

| Risk                           | Likelihood | Impact | Mitigation                                               |
| ------------------------------ | ---------- | ------ | -------------------------------------------------------- |
| Hình ảnh gốc chất lượng thấp   | Medium     | Medium | Sử dụng AI upscaling nếu cần, request ảnh gốc từ client  |
| Cloudflare D1 limitations      | Low        | Medium | D1 đủ cho usecase này; fallback: Turso hoặc Supabase     |
| Content migration thiếu data   | Medium     | High   | So sánh kỹ từng trang với website gốc, checklist content |
| SEO ranking drop sau migration | Medium     | High   | Redirect 301 từ old URLs, keep same slug patterns        |
| Performance budget vượt        | Low        | Medium | Bundle analysis, code splitting, image optimization      |
| Scope creep (thêm features)    | High       | Medium | Stick to MVP, document phase 2 features separately       |

## Resources Needed

### Tools & Services

- **Vercel Account** (Hobby/Pro tier) — frontend hosting, CI/CD, preview deploys
- **Cloudflare Account** (Free/Pro tier) — cho backend API (Workers, D1, R2, KV) nếu cần ở Phase 5+
- **GitHub** (source code + Vercel Git integration)
- **Resend** (email API — free tier 100 emails/day)
- **Google Maps API key** (for embed — or use iframe)
- **Figma** (optional — for design mockups)

### NPM Packages (Key)

- `react`, `react-dom`, `react-router`
- `tailwindcss`, `@tailwindcss/typography`
- `framer-motion`
- `lucide-react`
- `react-hook-form`, `zod`, `@hookform/resolvers`
- `@tanstack/react-query`
- `react-helmet-async`
- `embla-carousel-react` (lightweight carousel)
- `yet-another-react-lightbox` (gallery lightbox)
- `hono` (Workers API framework)
- `drizzle-orm` (D1 ORM — optional)
- `vitest`, `@playwright/test`
