---
phase: implementation
title: "Implementation Guide — Website Refactor SLTECH"
description: "Technical implementation notes, patterns, and code guidelines"
feature: website-refactor
status: draft
created: 2026-02-22
---

# Implementation Guide — Website Refactor SLTECH

## Development Setup

### Prerequisites

- Node.js ≥ 20 LTS
- pnpm ≥ 9 (preferred) or npm ≥ 10
- Cloudflare account (free tier)
- Wrangler CLI (`npm install -g wrangler`)
- Git

### Initial Setup Commands

```bash
# 1. Create Vite React project
pnpm create vite@latest sltech-website -- --template react-ts
cd sltech-website

# 2. Install core dependencies
pnpm add react-router tailwindcss @tailwindcss/typography
pnpm add framer-motion lucide-react react-helmet-async
pnpm add react-hook-form zod @hookform/resolvers
pnpm add @tanstack/react-query
pnpm add embla-carousel-react yet-another-react-lightbox

# 3. Install dev dependencies
pnpm add -D @types/react @types/react-dom
pnpm add -D eslint prettier eslint-config-prettier
pnpm add -D vitest @testing-library/react @testing-library/jest-dom
pnpm add -D @playwright/test

# 4. Initialize shadcn/ui
pnpm dlx shadcn@latest init

# 5. Add shadcn components needed
pnpm dlx shadcn@latest add button card dialog dropdown-menu
pnpm dlx shadcn@latest add input textarea label form
pnpm dlx shadcn@latest add navigation-menu sheet accordion tabs
pnpm dlx shadcn@latest add skeleton badge separator toast

# 6. Setup Workers project
mkdir workers && cd workers
pnpm init
pnpm add hono zod
pnpm add -D wrangler @cloudflare/workers-types
```

### Environment Configuration

**Frontend** (`.env`)

```env
VITE_API_URL=http://localhost:8787/api
VITE_SITE_URL=https://sltech.vn
VITE_GA_ID=         # Optional
```

**Workers** (`wrangler.toml`)

```toml
name = "sltech-api"
main = "src/index.ts"
compatibility_date = "2026-02-01"

[[d1_databases]]
binding = "DB"
database_name = "sltech-db"
database_id = "<your-d1-id>"

[[r2_buckets]]
binding = "R2"
bucket_name = "sltech-media"

[[kv_namespaces]]
binding = "KV"
id = "<your-kv-id>"

[vars]
ADMIN_API_KEY = ""
RESEND_API_KEY = ""
CONTACT_EMAIL = "songlinh@sltech.vn"
CORS_ORIGIN = "https://sltech.vn"
```

## Code Structure

### Directory Layout

```
sltech-website/
├── public/
│   ├── favicon.ico
│   ├── robots.txt
│   ├── sitemap.xml
│   └── og-image.jpg
├── src/
│   ├── components/
│   │   ├── layout/          # TopBar, Header, Footer, FloatingBar
│   │   ├── home/            # Hero, Solutions, Projects, Partners
│   │   ├── solutions/       # Solution grid, detail
│   │   ├── products/        # Product grid, detail, sidebar
│   │   ├── projects/        # Project grid, detail
│   │   ├── blog/            # Post list, detail
│   │   ├── gallery/         # Album grid, lightbox
│   │   ├── contact/         # Form, info
│   │   └── ui/              # shadcn/ui + custom reusable
│   ├── pages/               # Route page components
│   ├── hooks/               # Custom React hooks
│   ├── lib/                 # Utils, API client, constants
│   ├── types/               # TypeScript interfaces
│   ├── styles/              # Global CSS
│   ├── data/                # Static data/content (if not using API)
│   ├── App.tsx
│   ├── main.tsx
│   └── router.tsx           # React Router config
├── workers/
│   ├── src/
│   │   ├── index.ts         # Hono entry
│   │   ├── routes/          # API route handlers
│   │   ├── middleware/       # Auth, CORS, cache
│   │   ├── db/              # Schema, migrations, seed
│   │   └── lib/             # Helpers
│   ├── wrangler.toml
│   └── package.json
├── tests/
│   ├── unit/
│   ├── integration/
│   └── e2e/
├── scripts/
│   ├── download-images.ts   # Script to download WP images
│   ├── seed-database.ts     # Seed D1 with content
│   └── generate-sitemap.ts
├── tailwind.config.ts
├── vite.config.ts
├── tsconfig.json
└── package.json
```

### Naming Conventions

- **Components:** PascalCase (`HeroSlider.tsx`)
- **Hooks:** camelCase with `use` prefix (`useApi.ts`)
- **Utilities:** camelCase (`formatDate.ts`)
- **Types:** PascalCase with descriptive names (`Solution`, `ProductCategory`)
- **CSS:** TailwindCSS utility classes, custom classes with BEM if needed
- **API routes:** kebab-case (`/api/product-categories`)
- **Database columns:** snake_case (`created_at`)
- **URL slugs:** kebab-case Vietnamese (`he-thong-cctv-camera-quan-sat`)

## Implementation Notes

### Core Feature: Design System / Theme

```typescript
// src/lib/constants.ts
export const SITE = {
  name: "CÔNG TY TNHH TM CÔNG NGHỆ SONG LINH",
  shortName: "SLTECH",
  tagline: "Giải pháp tối ưu – Chất lượng vượt trội",
  phone: "0968.811.911",
  email: "songlinh@sltech.vn",
  address: "19 Linh Đông, Khu phố 7, P. Hiệp Bình, TP.HCM",
  workingHours: "08:00 - 17:00",
  portfolioUrl:
    "https://drive.google.com/file/d/1gY6VKUJDvS5NJT4mzvWCJDbOvZ3sUAEE/view",
  mapEmbedUrl: "...",
} as const;
```

### Color Palette (suggested)

```css
/* TailwindCSS custom theme */
:root {
  --color-primary: #1e3a5f; /* Navy blue — professional, trustworthy */
  --color-secondary: #e63946; /* Red accent — from SL logo */
  --color-accent: #457b9d; /* Teal — technology feel */
  --color-background: #f8f9fa;
  --color-surface: #ffffff;
  --color-text: #1a1a2e;
  --color-text-muted: #6b7280;
}
```

### Core Feature: Optimized Image Component

```tsx
// src/components/ui/OptimizedImage.tsx
import { useState } from "react";

interface OptimizedImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  lazy?: boolean;
}

export function OptimizedImage({
  src,
  alt,
  width,
  height,
  className,
  lazy = true,
}: OptimizedImageProps) {
  const [loaded, setLoaded] = useState(false);

  // Generate R2 URL with Cloudflare Image Resizing
  const optimizedSrc = src.startsWith("http")
    ? src
    : `${import.meta.env.VITE_CDN_URL}/${src}`;

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {!loaded && (
        <div className="absolute inset-0 bg-gray-200 animate-pulse" />
      )}
      <img
        src={optimizedSrc}
        alt={alt}
        width={width}
        height={height}
        loading={lazy ? "lazy" : "eager"}
        decoding="async"
        onLoad={() => setLoaded(true)}
        className={`transition-opacity duration-300 ${loaded ? "opacity-100" : "opacity-0"}`}
      />
    </div>
  );
}
```

### Core Feature: API Client

```typescript
// src/lib/api.ts
const API_URL = import.meta.env.VITE_API_URL;

async function fetchApi<T>(
  endpoint: string,
  options?: RequestInit,
): Promise<T> {
  const res = await fetch(`${API_URL}${endpoint}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  if (!res.ok) {
    throw new Error(`API Error: ${res.status}`);
  }

  const data = await res.json();
  return data.data;
}

export const api = {
  solutions: {
    list: () => fetchApi<Solution[]>("/solutions"),
    get: (slug: string) => fetchApi<Solution>(`/solutions/${slug}`),
  },
  products: {
    list: (category?: string) =>
      fetchApi<Product[]>(
        `/products${category ? `?category=${category}` : ""}`,
      ),
    get: (slug: string) => fetchApi<Product>(`/products/${slug}`),
    categories: () => fetchApi<ProductCategory[]>("/product-categories"),
  },
  projects: {
    list: (page = 1) =>
      fetchApi<PaginatedResponse<Project>>(`/projects?page=${page}`),
    get: (slug: string) => fetchApi<Project>(`/projects/${slug}`),
  },
  posts: {
    list: (page = 1) =>
      fetchApi<PaginatedResponse<Post>>(`/posts?page=${page}`),
    get: (slug: string) => fetchApi<Post>(`/posts/${slug}`),
  },
  gallery: {
    albums: () => fetchApi<GalleryAlbum[]>("/gallery"),
    images: (slug: string) => fetchApi<GalleryImage[]>(`/gallery/${slug}`),
  },
  partners: () => fetchApi<Partner[]>("/partners"),
  contact: (data: ContactForm) =>
    fetchApi<void>("/contact", {
      method: "POST",
      body: JSON.stringify(data),
    }),
};
```

### Core Feature: Router Setup

```typescript
// src/router.tsx
import { createBrowserRouter } from 'react-router';
import { lazy } from 'react';
import Layout from './components/layout/Layout';

const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Solutions = lazy(() => import('./pages/Solutions'));
const SolutionDetail = lazy(() => import('./pages/SolutionDetail'));
const Products = lazy(() => import('./pages/Products'));
const ProductDetail = lazy(() => import('./pages/ProductDetail'));
const Projects = lazy(() => import('./pages/Projects'));
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'));
const Blog = lazy(() => import('./pages/Blog'));
const BlogPost = lazy(() => import('./pages/BlogPost'));
const Gallery = lazy(() => import('./pages/Gallery'));
const Contact = lazy(() => import('./pages/Contact'));
const NotFound = lazy(() => import('./pages/NotFound'));

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'gioi-thieu', element: <About /> },
      { path: 'giai-phap', element: <Solutions /> },
      { path: 'giai-phap/:slug', element: <SolutionDetail /> },
      { path: 'san-pham', element: <Products /> },
      { path: 'san-pham/:slug', element: <ProductDetail /> },
      { path: 'du-an', element: <Projects /> },
      { path: 'du-an/:slug', element: <ProjectDetail /> },
      { path: 'tin-tuc', element: <Blog /> },
      { path: 'tin-tuc/:slug', element: <BlogPost /> },
      { path: 'thu-vien', element: <Gallery /> },
      { path: 'lien-he', element: <Contact /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]);
```

### Patterns & Best Practices

1. **Custom Hook Pattern** cho data fetching:

```typescript
// src/hooks/useApi.ts
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";

export function useSolutions() {
  return useQuery({ queryKey: ["solutions"], queryFn: api.solutions.list });
}

export function useSolution(slug: string) {
  return useQuery({
    queryKey: ["solution", slug],
    queryFn: () => api.solutions.get(slug),
  });
}
```

2. **SEO Pattern** cho mỗi page:

```tsx
import { Helmet } from "react-helmet-async";

function SolutionDetail({ solution }) {
  return (
    <>
      <Helmet>
        <title>{solution.title} | SLTECH</title>
        <meta name="description" content={solution.description} />
        <meta property="og:title" content={solution.title} />
        <meta property="og:image" content={solution.thumbnail} />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: solution.title,
            provider: { "@type": "Organization", name: "SLTECH" },
          })}
        </script>
      </Helmet>
      {/* page content */}
    </>
  );
}
```

3. **Scroll Animation Pattern:**

```tsx
import { motion } from "framer-motion";

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.6 },
};

<motion.div {...fadeInUp}>
  <SolutionCard />
</motion.div>;
```

## Integration Points

### R2 Image URLs

- Upload images to R2 bucket `sltech-media`
- Public access via custom domain: `media.sltech.vn` or R2 public URL
- Path pattern: `/{category}/{filename}` (e.g., `/projects/hdbank-datacenter.jpg`)

### Email Integration (Resend)

```typescript
// workers/src/lib/email.ts
export async function sendContactNotification(env: Env, data: ContactForm) {
  await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "noreply@sltech.vn",
      to: env.CONTACT_EMAIL,
      subject: `[SLTECH] Liên hệ mới từ ${data.company_name}`,
      html: `<h2>Thông tin liên hệ mới</h2>
             <p><strong>Công ty:</strong> ${data.company_name}</p>
             <p><strong>SĐT:</strong> ${data.phone}</p>
             <p><strong>Địa chỉ:</strong> ${data.address}</p>
             <p><strong>Nội dung:</strong> ${data.message}</p>`,
    }),
  });
}
```

## Error Handling

- **API errors:** TanStack Query handles retry, error states, stale data
- **Network errors:** Show toast notification with retry button
- **404 pages:** Custom NotFound page with navigation suggestions
- **Form errors:** Inline validation messages via React Hook Form + Zod
- **Image load errors:** Fallback placeholder image
- **Console errors:** Zero tolerance — fix all runtime errors (as opposed to current WP site)

## Performance Considerations

1. **Code Splitting:** Every page is `React.lazy()` imported
2. **Image Optimization:**
   - WebP format via Cloudflare Image Resizing
   - Responsive `srcset` for different viewports
   - Lazy loading with blur-up placeholder
   - Proper `width`/`height` attributes (no CLS)
3. **Font Loading:** `font-display: swap`, preload critical fonts
4. **CSS:** TailwindCSS purges unused styles → tiny CSS bundle
5. **Caching:**
   - Static assets: immutable cache (hashed filenames)
   - API responses: Cloudflare KV cache with 5min TTL
   - Cloudflare edge caching for HTML
6. **Bundle Analysis:** Use `rollup-plugin-visualizer` to monitor chunk sizes

## Security Notes

- **No user auth** on public site (admin API uses API key only)
- **CORS:** Restrict to `sltech.vn` origin in production
- **CSP Headers:** Configured via Cloudflare Pages headers file
- **Rate Limiting:** Contact form limited to 5 submissions/IP/hour
- **Input Sanitization:** Zod validation on all API inputs
- **XSS Prevention:** React's default escaping + DOMPurify for markdown content
- **Secrets:** All API keys in Cloudflare Workers env vars (never in code)
