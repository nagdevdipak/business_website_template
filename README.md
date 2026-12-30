# Business Ecosystem Website

A MERN + TypeScript monorepo implementing the full corporate sitemap, role-based authentication, CMS modules, business workflows, careers/recruitment API, and admin dashboard shell specified in [AI_BUILD_PROMPT.md](./AI_BUILD_PROMPT.md).

> **Placeholder notice:** Official organization name, logo, contact details, legal policies, biographies, prices, images, and verified impact metrics are intentionally represented with clearly labeled placeholders. Replace them through approved content and `SiteSetting` before production launch.

## Architecture

```text
business_website/
├── client/                  # React 18 + Vite + TypeScript + Tailwind CSS v4
│   ├── public/              # robots.txt, sitemap.xml
│   └── src/
│       ├── components/      # Header, Footer, Breadcrumbs, Layout, common UI
│       ├── data/            # Sitemap & placeholder specs
│       ├── lib/             # API client (credentials: 'include')
│       └── pages/           # Home, Section, Impact, Gallery, Careers, Contact, Login, Admin
├── server/                  # Node.js + Express + TypeScript + Mongoose + Zod
│   └── src/
│       ├── config/          # env.ts (Zod validation + prod secret guard), db.ts
│       ├── middleware/      # auth.ts (requireAuth/requireRole), errorHandler.ts
│       ├── modules/         # auth, users, pages, blogs, news, awards, impact, gallery,
│       │                    # events, books, orders, payments, coaching, tours, contact,
│       │                    # careers, admin, health
│       ├── scripts/         # seedAdmin.ts (secure first-admin bootstrap)
│       └── shared/          # response, pagination, asyncHandler, cmsSchemas, upload
├── .env.example             # Environment variable template
└── package.json             # Monorepo scripts
```

## Quick Start

1. **Configure environment**
   ```bash
   cp .env.example .env
   ```
   Set `MONGODB_URI`, `SESSION_SECRET` (required to be unique and >= 32 chars in production), and `CLIENT_ORIGIN`.

2. **Install dependencies**
   ```bash
   npm --prefix server install
   npm --prefix client install
   ```

3. **Bootstrap the first administrator** (never auto-creates or hardcodes credentials)
   ```bash
   ADMIN_NAME="Site Admin" \
   ADMIN_EMAIL="admin@yourdomain.com" \
   ADMIN_PASSWORD="use-a-strong-12+-char-password" \
   npm --prefix server run seed:admin
   ```

4. **Run locally**
   ```bash
   npm run dev:server   # API at http://localhost:5000 (/api/v1/health)
   npm run dev:client   # App at http://localhost:5173
   ```

## Scripts

```bash
npm run lint    # ESLint across server & client
npm run test    # Vitest unit/integration tests across server & client
npm run build   # TypeScript + Vite production builds
```

## API Overview (`/api/v1`)

| Area | Endpoints | Access |
|---|---|---|
| Health | `GET /health` | Public |
| Auth | `POST /auth/register` (always `customer`), `POST /auth/login`, `POST /auth/logout`, `GET /auth/me` | Public / Authenticated |
| CMS | `/pages`, `/blogs`, `/news`, `/awards`, `/impact`, `/gallery` | Public `GET` (published only); `POST`/`PATCH`/`DELETE`: `editor`, `admin` |
| Events | `GET /events`, `GET /events/:slug`, `POST /events/:id/register` | Public (`onlineLink` excluded); CRUD & `GET /:id/registrations`: `editor`, `admin` |
| Books | `GET /books`, `GET /books/:slug` | Public (published); CRUD: `admin` |
| Orders & Payments | `POST /orders`, `GET /orders/mine`, `POST /payments/webhook` | Authoritative DB pricing; HMAC-signed idempotent webhook; admin `GET /orders`, `PATCH /:id/status` |
| Enquiries | `POST /coaching/enquiries`, `POST /tours/enquiries`, `POST /contact` | Public submit; `GET`/`PATCH`: `admin` |
| Tours | `GET /tours`, `GET /tours/:slug` | Public (published); CRUD: `admin` |
| Careers | `GET /careers/departments`, `GET /careers/jobs`, `GET /careers/jobs/:slug`, `POST /careers/applications` | Public; management & applications: `hr`, `admin` |
| Admin | `GET /admin/dashboard`, `/admin/users`, `/admin/settings`, `/admin/audit-logs` | `admin` only (audit-logged writes) |

## Pre-Production Release Checklist

- [ ] Replace `ORG_PLACEHOLDER` and `client/public/sitemap.xml` / `robots.txt` domain (`https://example.com`) with official brand details and domain.
- [ ] Set a strong unique `SESSION_SECRET` (>= 32 chars) and run with `NODE_ENV=production` over HTTPS so session cookies include `Secure`.
- [ ] Connect real payment gateway (e.g., Razorpay), email provider, and S3-compatible object storage behind the existing abstractions.
- [ ] Obtain organization approval for Privacy Policy, Terms, Refund/Shipping Policy, Coaching disclaimer, Tour terms, and media consent records.
- [ ] Configure MongoDB backups, structured logging, error monitoring, and scheduled security audits.
- [ ] Add Playwright end-to-end tests against a staging database before launch.
