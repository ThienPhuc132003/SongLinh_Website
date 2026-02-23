---
phase: design
title: "System Design & Architecture — Website Refactor SLTECH"
description: "Technical architecture for modern React website with Cloudflare backend"
feature: website-refactor
status: draft
created: 2026-02-22
---

# System Design & Architecture — Website Refactor SLTECH

## Architecture Overview

```mermaid
graph TD
    subgraph "Client (Browser)"
        React[React SPA<br/>Vite + React Router]
        UI[TailwindCSS + shadcn/ui]
    end

    subgraph "Cloudflare Edge"
        Pages[Cloudflare Pages<br/>Static Hosting + SSR]
        Workers[Cloudflare Workers<br/>API / Form Handler]
        R2[Cloudflare R2<br/>Image & File Storage]
        D1[Cloudflare D1<br/>SQLite Database]
        KV[Cloudflare KV<br/>Cache / Config]
    end

    subgraph "External Services"
        Email[Email Service<br/>Resend / Mailgun]
        Analytics[CF Web Analytics]
        Maps[Google Maps Embed]
    end

    React -->|Static Assets| Pages
    React -->|API Calls| Workers
    Workers -->|Query| D1
    Workers -->|Read/Write| R2
    Workers -->|Cache| KV
    Workers -->|Send Email| Email
    React -->|Analytics| Analytics
    React -->|Map| Maps
```

### Key Architecture Decisions

- **SPA + SSG hybrid:** React with Vite for build tooling, pre-rendered static pages for SEO, client-side routing for UX
- **Cloudflare-native:** Zero external servers, leverage edge computing for global performance
- **No heavyweight CMS:** Content managed via D1 database + simple admin panel or markdown files

### Technology Stack

| Layer              | Technology                     | Rationale                                                      |
| ------------------ | ------------------------------ | -------------------------------------------------------------- |
| **Framework**      | React 19 + Vite 6              | Modern, fast DX, excellent ecosystem                           |
| **Routing**        | React Router v7                | File-based routing, SSR support                                |
| **Styling**        | TailwindCSS v4 + shadcn/ui     | Utility-first, consistent design system, accessible components |
| **Animation**      | Framer Motion                  | Smooth transitions, scroll animations                          |
| **Icons**          | Lucide React                   | Lightweight, consistent icon set                               |
| **Image handling** | Cloudflare Images / R2 + sharp | WebP/AVIF optimization, responsive images                      |
| **Forms**          | React Hook Form + Zod          | Performant validation                                          |
| **State**          | React Context + TanStack Query | Server state management                                        |
| **Hosting**        | Cloudflare Pages               | Edge-deployed, free SSL, fast globally                         |
| **API**            | Cloudflare Workers (Hono)      | Lightweight API framework on edge                              |
| **Database**       | Cloudflare D1 (SQLite)         | Serverless SQL for content                                     |
| **Storage**        | Cloudflare R2                  | S3-compatible object storage for images                        |
| **Cache**          | Cloudflare KV                  | Key-value store for config/cache                               |
| **Email**          | Resend                         | Transactional email API                                        |
| **Analytics**      | Cloudflare Web Analytics       | Privacy-focused, free                                          |
| **SEO**            | React Helmet Async             | Dynamic meta tags                                              |
| **Linting**        | ESLint + Prettier              | Code quality                                                   |
| **Testing**        | Vitest + Playwright            | Unit + E2E testing                                             |

## Data Models

### Entity Relationship Diagram

```mermaid
erDiagram
    SOLUTIONS ||--o{ SOLUTION_IMAGES : has
    SOLUTIONS {
        int id PK
        string slug UK
        string title
        text description
        text content_md
        string icon
        int sort_order
        boolean is_active
        datetime created_at
        datetime updated_at
    }

    PRODUCT_CATEGORIES ||--o{ PRODUCTS : contains
    PRODUCT_CATEGORIES {
        int id PK
        string slug UK
        string name
        string description
        string image_url
        int sort_order
        boolean is_active
    }

    PRODUCTS {
        int id PK
        int category_id FK
        string slug UK
        string name
        text description
        string image_url
        string spec_sheet_url
        int sort_order
        boolean is_active
        datetime created_at
    }

    PROJECTS {
        int id PK
        string slug UK
        string title
        text description
        string location
        string client_name
        string thumbnail_url
        text content_md
        int sort_order
        boolean is_featured
        boolean is_active
        datetime created_at
    }
    PROJECTS ||--o{ PROJECT_IMAGES : has

    PROJECT_IMAGES {
        int id PK
        int project_id FK
        string image_url
        string caption
        int sort_order
    }

    SOLUTION_IMAGES {
        int id PK
        int solution_id FK
        string image_url
        string caption
        int sort_order
    }

    POSTS {
        int id PK
        string slug UK
        string title
        text excerpt
        text content_md
        string thumbnail_url
        string category
        boolean is_published
        datetime published_at
        datetime created_at
        datetime updated_at
    }

    GALLERY_ALBUMS {
        int id PK
        string slug UK
        string title
        string cover_url
        int sort_order
        boolean is_active
    }
    GALLERY_ALBUMS ||--o{ GALLERY_IMAGES : contains

    GALLERY_IMAGES {
        int id PK
        int album_id FK
        string image_url
        string caption
        int sort_order
    }

    PARTNERS {
        int id PK
        string name
        string logo_url
        string website_url
        int sort_order
        boolean is_active
    }

    CONTACTS {
        int id PK
        string company_name
        string phone
        string address
        text message
        string status
        datetime created_at
    }

    SITE_CONFIG {
        string key PK
        text value
        string description
    }
```

## Page Structure & Layout Design

### Global Layout

```mermaid
graph TD
    subgraph "Layout"
        A[TopBar: Email / Hours / Phone]
        B[Header: Logo + Main Nav + Mobile Menu]
        C[Main Content Area]
        D[Footer: Company Info + Contact + Map + Product Links]
        E[Floating Action Bar: Contact / Call / Portfolio / ScrollTop]
    end
    A --> B --> C --> D
    D --> E
```

### Page-by-Page Layout Design

#### 1. Trang Chủ (`/`)

```
┌─────────────────────────────────────────┐
│ TopBar (email | hours | phone)          │
├─────────────────────────────────────────┤
│ Header (Logo | Nav | Mobile Toggle)     │
├─────────────────────────────────────────┤
│ Hero Section (Full-width slider/video)  │
│ - 3 slides with CTA buttons            │
├─────────────────────────────────────────┤
│ Giải Pháp Nổi Bật (6 solution cards)   │
│ - Icon + Title + Short desc + Link      │
├─────────────────────────────────────────┤
│ Về Chúng Tôi (Company intro + stats)   │
│ - Years of experience, projects count   │
├─────────────────────────────────────────┤
│ Dự Án Nổi Bật (Project carousel)       │
│ - Image + Title + Category overlay      │
├─────────────────────────────────────────┤
│ Đối Tác & Khách Hàng (Logo carousel)   │
│ - Partner logos auto-scroll             │
├─────────────────────────────────────────┤
│ CTA Section (Contact Us banner)         │
├─────────────────────────────────────────┤
│ Footer                                  │
├─────────────────────────────────────────┤
│ Floating Action Bar                     │
└─────────────────────────────────────────┘
```

#### 2. Giới Thiệu (`/gioi-thieu`)

```
┌─────────────────────────────────────────┐
│ Page Hero (Title + Breadcrumb)          │
├─────────────────────────────────────────┤
│ Company Overview (Rich text content)    │
│ - Pháp nhân, lĩnh vực, mục tiêu        │
├─────────────────────────────────────────┤
│ Timeline / Milestones                   │
├─────────────────────────────────────────┤
│ Team / Certificates Gallery             │
├─────────────────────────────────────────┤
│ Why Choose Us (3-4 value props)         │
└─────────────────────────────────────────┘
```

#### 3. Giải Pháp (`/giai-phap`)

```
┌─────────────────────────────────────────┐
│ Page Hero                               │
├─────────────────────────────────────────┤
│ Solutions Grid (11 items)               │
│ - Card: Image + Title + Short desc      │
│ - Hover effect, link to detail          │
└─────────────────────────────────────────┘

Giải Pháp Chi Tiết (`/giai-phap/:slug`)
┌─────────────────────────────────────────┐
│ Breadcrumb                              │
├─────────────────────────────────────────┤
│ Solution Title + Hero Image             │
├─────────────────────────────────────────┤
│ Rich Content (markdown rendered)        │
│ - Overview, features, architecture      │
│ - Inline images, diagrams               │
├─────────────────────────────────────────┤
│ Related Solutions                       │
├─────────────────────────────────────────┤
│ CTA: Contact for consultation           │
└─────────────────────────────────────────┘
```

#### 4. Sản Phẩm (`/san-pham`)

```
┌─────────────────────────────────────────┐
│ Page Hero                               │
├──────────┬──────────────────────────────┤
│ Sidebar  │ Product Grid                 │
│ - Cats   │ - Category tabs/accordion    │
│ - Recent │ - Product cards per category │
│   News   │ - Name + Image + Detail link │
└──────────┴──────────────────────────────┘

Sản Phẩm Chi Tiết (`/san-pham/:slug`)
┌─────────────────────────────────────────┐
│ Breadcrumb                              │
├─────────────────────────────────────────┤
│ Product Image Gallery | Product Info    │
│                       | Name, Specs     │
│                       | Download sheet  │
├─────────────────────────────────────────┤
│ Related Products                        │
└─────────────────────────────────────────┘
```

#### 5. Dự Án (`/du-an`)

```
┌─────────────────────────────────────────┐
│ Page Hero                               │
├─────────────────────────────────────────┤
│ Filter bar (by type/location)           │
├─────────────────────────────────────────┤
│ Project Grid (masonry or standard)      │
│ - Thumbnail + Title + Location overlay  │
│ - Pagination                            │
└─────────────────────────────────────────┘
```

#### 6. Tin Tức (`/tin-tuc`)

```
┌─────────────────────────────────────────┐
│ Page Hero                               │
├──────────┬──────────────────────────────┤
│ Sidebar  │ Article List                 │
│ - Cats   │ - Cards: Thumb + Title +     │
│ - Recent │   Excerpt + Date             │
│          │ - Pagination                  │
└──────────┴──────────────────────────────┘
```

#### 7. Thư Viện (`/thu-vien`)

```
┌─────────────────────────────────────────┐
│ Page Hero                               │
├─────────────────────────────────────────┤
│ Album Grid                              │
│ - Cover image + Album title             │
│ - Click → lightbox gallery              │
└─────────────────────────────────────────┘
```

#### 8. Liên Hệ (`/lien-he`)

```
┌─────────────────────────────────────────┐
│ Page Hero                               │
├───────────────────┬─────────────────────┤
│ Google Maps       │ Contact Form        │
│ (Embed)           │ - Company name      │
│                   │ - Phone             │
│ Company Info      │ - Address           │
│ - Address         │ - Message           │
│ - Hotline         │ - Submit button     │
│ - Email           │                     │
└───────────────────┴─────────────────────┘
```

## API Design (Cloudflare Workers — Hono)

### Public API Endpoints

| Method | Endpoint                  | Description                          |
| ------ | ------------------------- | ------------------------------------ |
| GET    | `/api/solutions`          | List all active solutions            |
| GET    | `/api/solutions/:slug`    | Get solution detail                  |
| GET    | `/api/products`           | List products (with category filter) |
| GET    | `/api/products/:slug`     | Get product detail                   |
| GET    | `/api/product-categories` | List product categories              |
| GET    | `/api/projects`           | List projects (paginated)            |
| GET    | `/api/projects/:slug`     | Get project detail                   |
| GET    | `/api/posts`              | List published posts (paginated)     |
| GET    | `/api/posts/:slug`        | Get post detail                      |
| GET    | `/api/gallery`            | List gallery albums                  |
| GET    | `/api/gallery/:slug`      | Get album images                     |
| GET    | `/api/partners`           | List partners                        |
| GET    | `/api/site-config`        | Get site configuration               |
| POST   | `/api/contact`            | Submit contact form                  |

### Admin API (protected with API key / Basic Auth)

| Method | Endpoint                   | Description           |
| ------ | -------------------------- | --------------------- |
| POST   | `/api/admin/solutions`     | Create solution       |
| PUT    | `/api/admin/solutions/:id` | Update solution       |
| DELETE | `/api/admin/solutions/:id` | Delete solution       |
| POST   | `/api/admin/upload`        | Upload image to R2    |
| POST   | `/api/admin/products`      | Create product        |
| PUT    | `/api/admin/products/:id`  | Update product        |
| ...    | ...                        | CRUD for all entities |

### Response Format

```json
{
  "success": true,
  "data": { ... },
  "meta": {
    "page": 1,
    "totalPages": 3,
    "total": 25
  }
}
```

## Component Breakdown

### Frontend Component Tree

```
src/
├── components/
│   ├── layout/
│   │   ├── TopBar.tsx          # Email, hours, phone
│   │   ├── Header.tsx          # Logo, nav, mobile menu
│   │   ├── Footer.tsx          # Company info, map, links
│   │   ├── FloatingBar.tsx     # Fixed bottom action bar
│   │   ├── PageHero.tsx        # Page title + breadcrumb
│   │   └── Layout.tsx          # Main layout wrapper
│   ├── home/
│   │   ├── HeroSlider.tsx      # Full-width image slider
│   │   ├── SolutionCards.tsx   # Featured solutions grid
│   │   ├── CompanyIntro.tsx    # About section with stats
│   │   ├── FeaturedProjects.tsx # Project carousel
│   │   ├── PartnerLogos.tsx    # Partner logo carousel
│   │   └── CTABanner.tsx       # Call-to-action section
│   ├── solutions/
│   │   ├── SolutionGrid.tsx    # Solutions listing grid
│   │   └── SolutionDetail.tsx  # Solution detail content
│   ├── products/
│   │   ├── ProductGrid.tsx     # Product listing grid
│   │   ├── ProductCard.tsx     # Individual product card
│   │   ├── CategorySidebar.tsx # Category filter sidebar
│   │   └── ProductDetail.tsx   # Product detail page
│   ├── projects/
│   │   ├── ProjectGrid.tsx     # Project listing with filter
│   │   ├── ProjectCard.tsx     # Project card component
│   │   └── ProjectDetail.tsx   # Project detail page
│   ├── blog/
│   │   ├── PostList.tsx        # Blog post listing
│   │   ├── PostCard.tsx        # Blog post card
│   │   └── PostDetail.tsx      # Blog post detail
│   ├── gallery/
│   │   ├── AlbumGrid.tsx       # Gallery album grid
│   │   └── Lightbox.tsx        # Image lightbox viewer
│   ├── contact/
│   │   ├── ContactForm.tsx     # Contact form with validation
│   │   └── ContactInfo.tsx     # Company contact info
│   └── ui/
│       ├── (shadcn/ui components)
│       ├── OptimizedImage.tsx  # Lazy loading + WebP
│       ├── Carousel.tsx        # Reusable carousel
│       ├── Breadcrumb.tsx      # Navigation breadcrumb
│       ├── Pagination.tsx      # Page navigation
│       ├── ScrollToTop.tsx     # Scroll to top button
│       └── LoadingSpinner.tsx  # Loading states
├── pages/
│   ├── Home.tsx
│   ├── About.tsx
│   ├── Solutions.tsx
│   ├── SolutionDetail.tsx
│   ├── Products.tsx
│   ├── ProductDetail.tsx
│   ├── Projects.tsx
│   ├── ProjectDetail.tsx
│   ├── Blog.tsx
│   ├── BlogPost.tsx
│   ├── Gallery.tsx
│   ├── Contact.tsx
│   └── NotFound.tsx
├── hooks/
│   ├── useApi.ts              # API fetching hook
│   ├── useScrollAnimation.ts  # Intersection observer
│   └── useMediaQuery.ts       # Responsive breakpoints
├── lib/
│   ├── api.ts                 # API client
│   ├── constants.ts           # Site constants
│   ├── utils.ts               # Utility functions
│   └── seo.ts                 # SEO helpers
├── styles/
│   └── globals.css            # TailwindCSS + custom styles
├── types/
│   └── index.ts               # TypeScript interfaces
├── App.tsx
└── main.tsx
```

### Backend (Workers) Structure

```
workers/
├── src/
│   ├── index.ts               # Hono app entry
│   ├── routes/
│   │   ├── solutions.ts
│   │   ├── products.ts
│   │   ├── projects.ts
│   │   ├── posts.ts
│   │   ├── gallery.ts
│   │   ├── partners.ts
│   │   ├── contact.ts
│   │   ├── upload.ts
│   │   └── config.ts
│   ├── middleware/
│   │   ├── auth.ts            # Admin auth middleware
│   │   ├── cors.ts            # CORS handler
│   │   └── cache.ts           # Response caching
│   ├── db/
│   │   ├── schema.sql         # D1 schema
│   │   ├── seed.sql           # Initial data
│   │   └── migrations/
│   └── lib/
│       ├── r2.ts              # R2 helpers
│       ├── email.ts           # Email sending
│       └── validation.ts     # Zod schemas
├── wrangler.toml              # Cloudflare config
└── package.json
```

## Design Decisions

### 1. Why React + Vite (not Next.js)?

- Cloudflare Pages có full support cho Vite
- SPA approach đủ cho corporate website
- Lighter bundle, không cần SSR phức tạp
- SEO handled via pre-rendering (vite-plugin-ssr hoặc react-snap)

### 2. Why Cloudflare D1 (not Supabase/PlanetScale)?

- Zero-cost cho lượng data nhỏ
- Same ecosystem — không cần external DB connection
- SQLite đủ cho corporate website (~100-500 records)
- Built-in backups

### 3. Why TailwindCSS + shadcn/ui (not MUI/Ant Design)?

- Smaller bundle size
- Full design control (không bị locked vào design system)
- shadcn/ui = copy-paste components, dễ customize
- TailwindCSS v4 có native CSS support

### 4. Why Hono (not Express)?

- Edge-native (designed for Workers/Deno/Bun)
- Ultra-lightweight (~14KB)
- TypeScript-first
- Middleware ecosystem tốt

## Non-Functional Requirements

### Performance

- **Target:** Lighthouse ≥ 90 all categories
- **FCP:** ≤ 1.5s
- **LCP:** ≤ 2.5s
- **CLS:** ≤ 0.1
- **Image optimization:** WebP/AVIF via Cloudflare Image Transform
- **Code splitting:** Per-route lazy loading
- **CDN:** Cloudflare global edge (300+ PoPs)

### Security

- HTTPS enforced (Cloudflare SSL)
- CSP headers
- Rate limiting on contact form API
- Admin API protected with API key
- Input sanitization / Zod validation
- R2 presigned URLs for uploads

### SEO

- Pre-rendered HTML for crawlers
- Dynamic meta tags per page (title, description, OG)
- Structured data (JSON-LD): Organization, Product, BreadcrumbList
- sitemap.xml auto-generated
- robots.txt
- Canonical URLs

### Accessibility

- WCAG 2.1 AA compliance
- Keyboard navigation
- Screen reader support
- Color contrast ratios
- Focus management on route changes

### Scalability

- Cloudflare edge = auto-scaling
- R2 = unlimited storage
- D1 = 5GB free tier (more than enough)
- No server to manage
