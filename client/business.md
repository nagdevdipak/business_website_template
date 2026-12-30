# Business Ecosystem Website

A MERN-stack business website and content-management platform based on the supplied sitemap/reference image. The intended site combines corporate information, business offerings, publishing, media, events, careers, and an administrator-managed content system.

> **Project status:** Planning / initial specification. This README describes the target system; it does not claim that the application has already been implemented.

## 1. Project goals

Build one responsive platform where visitors can learn about the organization and explore its offerings, while authorized staff can manage content and business enquiries through a secure admin dashboard.

### Core modules

- Corporate profile: Who We Are, Business Ecosystem, Philosophy, How We Work, Founder / CMD, Achievements.
- Books & Thoughts: Book catalogue and book selling, blogs.
- Offerings: Live webinars, life-coaching enquiries/bookings, foreign-tour packages and enquiries.
- Expansion and impact: Pan India Expansion and Global Vision; Employment, Entrepreneurship, Financial Literacy, Skill Development, Technology, Social Contribution.
- Media & Gallery: Events, Awards, Business Events, Team, Media Coverage, Photos / Videos.
- Careers: Join Our Team, Current Openings, Departments, Employee Benefits, Apply Now.
- News & Updates.
- Contact Us.
- Secure admin dashboard and CMS.

## 2. Sitemap

| Navigation group | Pages / content |
|---|---|
| Who We Are | Organization overview, Business Ecosystem, Philosophy, How We Work, Founder / CMD |
| Achievements & vision | Our Achievements, Books & Thoughts, Pan India → Global Vision |
| Offerings | Book Selling (books by Dr. D. D. Dhongade Patil), Blogs, Live Webinar, Life Coach, Foreign Tours, Awards |
| Our Impact | Employment, Entrepreneurship, Financial Literacy, Skill Development, Technology, Social Contribution |
| Media & Gallery | Events, Awards, Business Events, Team, Media Coverage, Photos / Videos |
| Careers | Join Our Team, Current Openings, Departments, Employee Benefits, Apply Now |
| News & Updates | News listing, news detail, updates |
| Contact | Contact details, enquiry form, social links |

Suggested “Explore Us” sequence from the reference image:

**Who We Are → Our Business Ecosystem → Our Philosophy → How We Work → Founder / CMD → Our Achievements → Books & Thoughts → Pan India → Global Vision → News / Media → Contact Us**

Use grouped navigation and a footer sitemap rather than crowding all links into the top navigation.

## 3. User roles

| Role | Typical permissions |
|---|---|
| Visitor | Browse public pages; submit contact, event, coaching, tour, or job forms |
| Customer (optional) | Manage own profile, orders, and registrations |
| Content Editor | Manage permitted pages, blogs, news, events, and gallery content |
| HR / Recruiter | Manage departments, job openings, applications, and permitted applicant documents |
| Administrator | Manage users, roles, settings, all content, orders, enquiries, and reports |

All protected permissions must be checked by the backend. Hiding a button in React is not authorization.

## 4. Recommended technology

| Layer | Technology |
|---|---|
| Frontend | React + Vite + TypeScript |
| Routing | React Router |
| Styling | Tailwind CSS and accessible reusable components |
| Backend | Node.js + Express.js + TypeScript |
| Database | MongoDB + Mongoose |
| Authentication | Secure sessions or access/refresh token strategy; hashed passwords |
| Validation | Zod/Joi (client and server; server is authoritative) |
| File storage | Local development storage; object storage in production |
| Payments | Provider abstraction; sandbox first, provider to be confirmed |
| Email | Configurable email provider |
| Testing | Vitest, React Testing Library, Supertest; Playwright for E2E |
| API docs | OpenAPI / Swagger |

If the repository already exists, inspect it and adapt to its conventions before replacing technologies or configuration.

## 5. Suggested repository structure

```text
business-ecosystem-website/
├── client/
│   ├── public/
│   └── src/
│       ├── app/
│       ├── assets/
│       ├── components/
│       │   ├── common/
│       │   ├── layout/
│       │   └── forms/
│       ├── features/
│       │   ├── auth/
│       │   ├── pages/
│       │   ├── books/
│       │   ├── blogs/
│       │   ├── events/
│       │   ├── coaching/
│       │   ├── tours/
│       │   ├── gallery/
│       │   ├── careers/
│       │   ├── news/
│       │   └── admin/
│       ├── hooks/
│       ├── lib/
│       ├── routes/
│       ├── types/
│       └── main.tsx
├── server/
│   └── src/
│       ├── config/
│       ├── middleware/
│       ├── modules/
│       │   ├── auth/
│       │   ├── users/
│       │   ├── pages/
│       │   ├── books/
│       │   ├── orders/
│       │   ├── payments/
│       │   ├── blogs/
│       │   ├── events/
│       │   ├── coaching/
│       │   ├── tours/
│       │   ├── awards/
│       │   ├── impact/
│       │   ├── gallery/
│       │   ├── careers/
│       │   ├── news/
│       │   ├── contact/
│       │   └── settings/
│       ├── shared/
│       ├── utils/
│       ├── app.ts
│       └── server.ts
├── docs/
│   ├── sitemap.md
│   ├── api.md
│   └── deployment.md
├── .env.example
├── .gitignore
├── package.json
├── AI_BUILD_PROMPT.md
└── README.md
```

This is a proposed structure. Adjust it to the actual repository and avoid unnecessary abstraction.

## 6. Main data entities

Suggested MongoDB collections:

- `users`
- `pages`
- `books`
- `orders`
- `payments`
- `blogposts`
- `events`
- `registrations`
- `coachingenquiries`
- `tourpackages`
- `tourenquiries`
- `awards`
- `impactitems`
- `galleryitems`
- `departments`
- `jobs`
- `jobapplications`
- `newsposts`
- `contactenquiries`
- `sitesettings`
- `auditlogs`

Use timestamps, validation, indexes, and appropriate references. Store order item and price snapshots so historical orders remain accurate if a book's price changes. Never store card numbers, UPI PINs, passwords in plain text, or payment secrets.

## 7. Local setup

### Prerequisites

- Node.js LTS and npm
- MongoDB local instance or a secured MongoDB connection string
- Git
- A code editor such as VS Code

### Clone and install

```bash
git clone <your-repository-url>
cd business-ecosystem-website
```

Install dependencies using the package manager and scripts defined by the generated project. If using separate client/server packages:

```bash
cd client
npm install

cd ../server
npm install
```

Create environment files from `.env.example` and fill in local development values. Never commit `.env`.

Example environment variables (names may be adjusted to match implementation):

```env
# Server
NODE_ENV=development
PORT=5000
CLIENT_ORIGIN=http://localhost:5173
MONGODB_URI=mongodb://127.0.0.1:27017/business_ecosystem
SESSION_SECRET=replace_with_a_long_random_secret

# Initial administrator bootstrap
ADMIN_NAME=
ADMIN_EMAIL=
ADMIN_PASSWORD=

# File storage
UPLOAD_PROVIDER=local
UPLOAD_MAX_SIZE_MB=10

# Email (optional until configured)
EMAIL_PROVIDER=
EMAIL_FROM=
EMAIL_API_KEY=

# Payments (optional; use sandbox credentials only during development)
PAYMENT_PROVIDER=
PAYMENT_KEY_ID=
PAYMENT_KEY_SECRET=
PAYMENT_WEBHOOK_SECRET=
```

The application must validate required environment variables at startup and fail with a clear message if configuration is missing. Do not put secret values in frontend environment variables.

### Run the application

Use the actual scripts supplied by the implementation. A typical setup may expose:

```bash
# In server/
npm run dev

# In client/
npm run dev
```

Typical local URLs:
- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:5000/api/v1`
- Health endpoint: `http://localhost:5000/api/v1/health`

These URLs are suggested defaults; confirm them against the actual configuration.

## 8. Development phases

1. **Discovery:** Inspect repository, finalize sitemap, user flows, architecture, and organization-specific unknowns.
2. **Foundation:** Configure frontend/backend, database, health check, environment validation, linting, and tests.
3. **Public UI:** Design system, responsive navigation, homepage, footer, and all sitemap pages.
4. **Authentication:** Secure sign-in, role-based access, admin bootstrap, and authorization tests.
5. **CMS:** Pages, blogs, news, awards, impact, gallery, events, and webinars.
6. **Business workflows:** Books, cart, orders, sandbox payments, coaching enquiries, and tour enquiries.
7. **Careers:** Departments, job openings, applications, and secure resume uploads.
8. **Admin dashboard:** CRUD, filters, pagination, audit logs, and reporting.
9. **QA:** Unit/integration/E2E, responsive, accessibility, security, SEO, and performance checks.
10. **Release:** Production storage, email/payment configuration, deployment, backups, monitoring, and handover.

## 9. Testing checklist

- [ ] Every section in the reference sitemap is accessible from navigation or footer.
- [ ] Navigation and layouts work on mobile, tablet, and desktop.
- [ ] Public forms validate input and display useful success/error messages.
- [ ] Authentication and logout work.
- [ ] Visitor cannot access admin endpoints.
- [ ] Editor, HR, and admin permissions are correctly separated.
- [ ] CRUD operations persist to MongoDB.
- [ ] Book/order workflow is tested; payment is verified server-side in sandbox mode.
- [ ] Event registration is saved and manageable.
- [ ] Coaching and tour enquiries are saved and manageable.
- [ ] Job applications and resume uploads are protected.
- [ ] Upload type and size restrictions are enforced.
- [ ] Draft/private content is not publicly accessible or indexed.
- [ ] API errors do not leak secrets or stack traces in production.
- [ ] README setup steps have been tested on a clean environment.

## 10. Security and privacy

- Hash passwords with bcrypt or Argon2.
- Enforce role permissions in backend middleware.
- Validate and sanitize all request data.
- Configure Helmet, CORS allowlists, rate limits, secure cookies, and CSRF protections where applicable.
- Verify payment webhooks with signatures and idempotent processing.
- Restrict and validate uploads; use private storage for applicant resumes.
- Keep secrets out of source control and logs.
- Collect only necessary personal data and define retention/deletion procedures.
- Obtain approval for privacy policy, terms, refund/shipping rules, and consent text.
- Have applicable Indian privacy, consumer, e-commerce, tax, employment, and payment obligations reviewed before production launch.

## 11. Content and business information still required

The reference image provides the sitemap, not the organization's full business content. Before launch, obtain approved versions of:

- Official organization name, logo, tagline, brand colors, and typography.
- Founder / CMD name, approved biography, photograph, and designation.
- Company overview, philosophy, business ecosystem, and “How We Work” copy.
- Verified achievements, awards, impact data, and media coverage.
- Book details, author information, prices, inventory, shipping, tax, and refund policies.
- Webinar/event schedule, registration rules, and online meeting provider.
- Life-coaching service scope, coach credentials, pricing, and booking policy.
- Foreign-tour destinations, itineraries, inclusions, prices, travel terms, and disclaimers.
- Department descriptions, employee benefits, job details, and HR contact.
- Official address, phone, email, social media links, and business hours.
- Privacy policy, terms and conditions, cookie notice if applicable, and consent text.
- Approved photos/videos and permission to publish them.

Use explicit placeholders until these details are supplied. Do not fabricate metrics, testimonials, certifications, customer logos, biographies, or contact information.

## 12. Deployment notes

Before production:
1. Choose hosting for the React frontend and Express API.
2. Provision managed MongoDB with authentication, network restrictions, backups, and least-privilege credentials.
3. Configure HTTPS, production CORS origins, secure cookies, and secrets.
4. Configure private object storage for uploads and a CDN for public assets if needed.
5. Configure email provider and verify sender domain.
6. Configure payment provider live credentials only after sandbox testing and business verification.
7. Set up logs, uptime monitoring, backups, and restore testing.
8. Run security, accessibility, performance, and end-to-end checks.
9. Publish approved policies and legal disclosures.
10. Create a documented administrator handover.

## 13. Related build specification

See [`AI_BUILD_PROMPT.md`](./AI_BUILD_PROMPT.md) for the detailed prompt to give an AI coding agent. It contains the full feature requirements, design direction, security expectations, phased implementation instructions, and acceptance criteria.

---

**Reminder:** This document is the project specification, not proof of implementation. Update commands, endpoints, environment variables, and feature status to match the code that is actually delivered.
