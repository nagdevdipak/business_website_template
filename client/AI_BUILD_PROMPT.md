# AI Build Prompt — Business Ecosystem Website

## Role

Act as a senior full-stack software architect, UI/UX designer, MERN developer, database designer, security engineer, and QA engineer. Build a production-oriented, responsive business ecosystem website based on the requirements below and the supplied reference image.

Do not build only a static landing page. Build a complete website with a public-facing frontend, secure authentication, role-based administration, database-backed content management, and working business workflows.

## 1. Project objective

Create a professional business website that presents an organization, its founder, philosophy, business ecosystem, achievements, services, impact, media, news, and career opportunities. The website must also support content publishing, book sales, webinar/event registrations, life-coaching enquiries or bookings, tour enquiries, and job applications.

The supplied image is a sitemap/content checklist. Preserve its information architecture and all listed items. Improve spelling, consistency, navigation, readability, and user experience without silently deleting any section.

**Important:** The image does not provide the organization's official name, logo, brand guidelines, contact details, legal information, prices, biographies, or actual business policies. Use clearly marked editable placeholders for these. Do not invent claims, awards, testimonials, addresses, phone numbers, staff, or company history.

## 2. Sitemap and required content

### Main navigation / primary sections

1. **Who We Are**
   - Organization overview
   - Our Business Ecosystem
   - Our Philosophy
   - How We Work
   - Founder / CMD
   - Our Achievements
   - Books & Thoughts
   - Pan India → Global Vision
   - News / Media
   - Contact Us

2. **Business and knowledge offerings**
   - Book Selling — books by Dr. D. D. Dhongade Patil
   - Blogs
   - Live Webinar
   - Life Coach
   - Foreign Tours
   - Awards
   - How We Work
   - Founder / CMD
   - Pan India Expansion
   - Our Impact:
     - Employment
     - Entrepreneurship
     - Financial Literacy
     - Skill Development
     - Technology
     - Social Contribution

3. **Media & Gallery**
   - Events
   - Awards
   - Business Events
   - Team
   - Media Coverage
   - Photos / Videos

4. **Careers**
   - Join Our Team
   - Current Openings
   - Departments
   - Employee Benefits
   - Apply Now

5. **News & Updates**
   - News listing
   - Update/article detail pages
   - Categories, publication dates, and featured items

### Suggested information architecture

Avoid placing every item in one crowded navigation bar. Use a clear desktop mega-menu or grouped dropdowns and a mobile navigation drawer. Add a footer sitemap with all major sections. The right-side flow in the reference image should be represented as a clear “Our Journey / Explore Us” sequence:

Who We Are → Our Business Ecosystem → Our Philosophy → How We Work → Founder / CMD → Our Achievements → Books & Thoughts → Pan India → Global Vision → News / Media → Contact Us.

## 3. User roles and permissions

Implement secure role-based access control (RBAC):

- **Visitor:** Browse public pages, read blogs/news, view gallery, browse books and job openings, submit public forms.
- **Registered customer (optional):** Manage own profile, view own orders and registrations, subject to the chosen commerce and event workflows.
- **Content editor:** Create and edit assigned content such as blogs, news, events, and gallery items; cannot manage users, payment settings, or administrator roles.
- **HR/recruiter:** Manage departments and job openings, review applications, update application status, and download permitted application documents.
- **Administrator:** Full access to site settings, users and roles, content, products, orders, events, enquiries, careers, gallery, and reports.

The first administrator must be created through a secure setup/seed process or protected invitation. Never expose a public “make me admin” option. Do not hardcode production credentials.

## 4. Functional requirements

### A. Public website
- Responsive homepage with hero section, organization introduction, key offerings, impact highlights, latest news, upcoming events, featured books, gallery preview, and clear calls to action.
- Reusable header, footer, breadcrumbs, cards, forms, and page layouts.
- Search and category filters where useful.
- Contact page with validated enquiry form and configurable contact details.
- Social media links configurable from admin settings.
- Loading, empty, success, and error states for all data-driven sections.

### B. Books and online selling
- Book catalogue with cover image, title, author, description, price, availability, and category.
- Book detail page and search/filter/sort.
- Shopping cart and checkout flow.
- Order creation, order history, and administrator order management.
- Payment gateway integration behind a provider abstraction. Use a sandbox/test mode first (for example, Razorpay if selected by the organization); verify payment status server-side using signed webhooks. Never trust a frontend success redirect as proof of payment.
- Store only necessary order/payment references. Do not store card details, UPI PINs, or other payment credentials.
- Shipping, tax, refund, cancellation, and invoice rules must be configurable and confirmed by the organization before production launch.

### C. Blogs
- Blog list, detail page, author, category, tags, cover image, publication date, SEO metadata.
- Admin/editor create, edit, preview, publish, unpublish, and schedule if supported.
- Use safe rich-text/Markdown rendering and sanitize user-generated HTML.

### D. Live webinars and events
- Event listing with title, description, banner, date/time/time zone, venue or online link, capacity, registration deadline, and status.
- Registration form and attendee list for authorized staff.
- Confirmation message/email integration can be configured.
- Do not expose private meeting links to unauthorized visitors. Make attendance, payment, and cancellation policies configurable.

### E. Life coach
- Service information and coach profile content managed by admin.
- Enquiry or appointment request form with preferred date/time and contact details.
- Admin can review and update enquiry/booking status.
- Do not present coaching as medical or mental-health treatment unless the organization has the required qualifications and explicitly approves that claim.

### F. Foreign tours
- Tour packages with destination, itinerary, duration, inclusions/exclusions, indicative price, images, and enquiry/booking CTA.
- Enquiry form and admin lead management.
- Clearly state that visa, travel, insurance, cancellation, and pricing details require organization approval. Do not invent package details.

### G. Awards and impact
- Awards/recognition records with title, issuer, date, description, and optional evidence/media.
- Impact pages for Employment, Entrepreneurship, Financial Literacy, Skill Development, Technology, and Social Contribution.
- Any numeric impact metrics must be entered and verified by an authorized administrator; do not generate sample statistics that look real.

### H. Media & gallery
- Categorized gallery for Events, Awards, Business Events, Team, Media Coverage, Photos, and Videos.
- Support image/video embeds or managed uploads with captions, alt text, dates, and categories.
- Validate file type and size; restrict uploads to authorized roles; use secure storage and avoid exposing private file paths.
- Obtain consent/rights for identifiable people and third-party media before publication.

### I. Careers and recruitment
- Careers landing page, Join Our Team, Current Openings, Departments, Employee Benefits, Apply Now.
- Job details: title, department, location, work mode, employment type, description, responsibilities, qualifications, experience, application deadline, and status.
- Application form with applicant details, resume upload, consent checkbox, and job reference.
- HR dashboard to view/filter applications, update status, and securely access resumes.
- Validate uploads and protect applicant personal information. Define retention and deletion policy before launch.

### J. News & updates
- News listing and details, categories, dates, featured status, cover images, SEO fields.
- Admin/editor publishing workflow.

### K. Admin dashboard / CMS
Create a protected dashboard with:
- Overview counts and recent activity (only real database values).
- Manage pages and navigation.
- Manage books, inventory, orders, and payment references.
- Manage blogs, news, events, webinars, gallery, awards, impact content, tours, and coaching enquiries.
- Manage jobs, departments, employee-benefit content, and applications.
- Manage contact enquiries, users, roles, and site settings.
- Search, filters, pagination, status changes, and confirmation before destructive actions.
- Audit log for important administrative actions.
- Server-side permission checks for every protected API route.

## 5. Design direction

Create a polished, trustworthy, modern corporate website.

- Use the reference image's deep navy / indigo and white as initial visual inspiration, but do not reproduce its low-readability layout.
- Use a clean light content surface with dark navy sections, restrained accent color, strong typography, generous whitespace, and consistent spacing.
- The design should feel professional and credible, not like a generic template or a crowded link directory.
- Desktop: grouped mega-menu or dropdown navigation; mobile: accessible drawer/menu.
- Use a clear hierarchy, readable font sizes, visible focus states, keyboard navigation, and sufficient color contrast.
- Use real organization-provided images and copy when available. Until then, use neutral placeholders clearly labeled “Replace with approved content/image”.
- Avoid fabricated testimonials, counters, logos, press mentions, and founder biography.
- Use subtle transitions only; respect reduced-motion preferences.
- Provide responsive layouts for mobile, tablet, and desktop.

## 6. Recommended technology stack

Use a maintainable MERN architecture:

- Frontend: React, Vite, React Router, TypeScript preferred, Tailwind CSS, accessible component patterns.
- Backend: Node.js, Express.js, TypeScript preferred.
- Database: MongoDB with Mongoose.
- Authentication: secure server-managed sessions or short-lived access tokens with refresh strategy; hash passwords with bcrypt/Argon2. Use secure, HttpOnly, SameSite cookies where appropriate.
- Validation: Zod/Joi or equivalent on both client and server; server validation is authoritative.
- File storage: local storage only for development; production object storage (for example S3-compatible storage) via an abstraction.
- Payments: provider abstraction with sandbox configuration; choose and configure the actual provider with the organization.
- Email: provider abstraction with environment-based credentials; development mail preview/logging only.
- Testing: Vitest/React Testing Library for frontend; Jest/Vitest + Supertest for backend; end-to-end tests with Playwright where practical.
- API documentation: OpenAPI/Swagger.
- Deployment: frontend and backend can be deployed separately; MongoDB hosted securely. Provide environment-variable documentation.

If the existing repository already has a stack, inspect it first and preserve working conventions unless there is a strong technical reason to change.

## 7. Suggested data models

Design normalized, maintainable Mongoose schemas with timestamps, indexes, validation, and ownership/status fields where relevant:

- User: name, email, passwordHash, role, status, lastLoginAt.
- Page: title, slug, section, content, SEO fields, status, publishedAt.
- Book/Product: title, slug, author, description, images, price, stock, status.
- Order: user/contact reference, line items snapshot, totals, shipping details, payment status, order status.
- Payment: order reference, provider, provider payment/order IDs, amount, currency, verification status; never store sensitive payment credentials.
- BlogPost: title, slug, excerpt, content, author, category, tags, cover image, status, publishedAt, SEO.
- Event/Webinar: title, description, event type, date/time, time zone, venue/online details, capacity, registration settings, status.
- Registration: event reference, attendee details, status, createdAt.
- CoachingEnquiry/Booking: contact details, service, preferred slot, message, status.
- TourPackage: title, destination, itinerary, duration, inclusions, exclusions, price label, images, status.
- TourEnquiry: package reference, contact details, travellers, message, status.
- Award: title, issuer, date, description, media.
- ImpactItem: category, title, description, verified metrics (optional), media.
- GalleryItem: category, media URL/key, media type, caption, alt text, publication status.
- Department: name, description, status.
- Job: title, department, location, work mode, type, description, requirements, deadline, status.
- JobApplication: job reference, applicant details, resume key, consent, status.
- NewsPost: title, slug, summary, content, category, cover image, publishedAt, status.
- ContactEnquiry: name, email, phone (optional), subject, message, status.
- SiteSetting: brand details, logo, contact details, social links, navigation, legal links.
- AuditLog: actor, action, entity type/id, timestamp, safe metadata.

Avoid collecting unnecessary personal data. Add indexes for slugs, email, status, dates, and frequently filtered fields. Use references and embedded snapshots appropriately.

## 8. Security, privacy, and reliability

- Enforce authorization on the server, not just by hiding frontend buttons.
- Validate and sanitize all incoming data.
- Use Helmet, secure CORS allowlist, rate limiting, and safe error handling.
- Protect authentication and forms against brute force, injection, XSS, CSRF where relevant, and abuse.
- Never commit `.env`, secrets, private keys, or production credentials.
- Use password hashing; never log passwords, tokens, full payment payloads, or sensitive applicant data.
- Validate upload MIME type, extension, size, and content where feasible; generate safe filenames.
- Use secure cookies and HTTPS in production.
- Verify payment webhooks using the provider's signature and make webhook processing idempotent.
- Add backups, logging, monitoring, and an incident/recovery plan before production.
- Add privacy policy, terms, refund/shipping policy, cookie notice if applicable, and consent wording only after the organization approves the text.
- Follow applicable Indian privacy, consumer, e-commerce, tax, employment, and payment requirements with qualified review before launch.

## 9. SEO, accessibility, and performance

- Semantic HTML, correct heading hierarchy, labels, keyboard operation, visible focus, alt text, and accessible form errors.
- Responsive images, lazy loading, optimized assets, pagination, and caching where appropriate.
- Unique page titles/descriptions, canonical URLs, Open Graph metadata, sitemap.xml, robots.txt, and structured data only when accurate.
- Do not publish draft or private content in search indexes.

## 10. API design expectations

Use versioned REST endpoints under `/api/v1`. Examples:

- `/auth/register`, `/auth/login`, `/auth/logout`, `/auth/me`
- `/pages`, `/books`, `/orders`, `/payments/webhook`
- `/blogs`, `/events`, `/events/:id/register`
- `/coaching/enquiries`, `/tours`, `/tours/enquiries`
- `/gallery`, `/awards`, `/impact`, `/news`
- `/careers/jobs`, `/careers/applications`
- `/contact`
- `/admin/dashboard`, `/admin/users`, `/admin/settings`, and protected resource-management endpoints

Use consistent response envelopes, HTTP status codes, pagination, filtering, and centralized error handling. Document every endpoint and permission.

## 11. Development workflow — work in phases

Do not attempt to generate the entire application in one unreviewable code dump. Work phase by phase, keeping the app runnable.

1. **Discovery and planning:** Inspect repository, confirm assumptions, list unknown business details, produce sitemap, user flows, architecture, and task checklist.
2. **Foundation:** Set up monorepo or clear frontend/backend folders, environment files, database connection, health endpoint, shared configuration, linting, and test setup.
3. **Design system and public shell:** Build responsive header, navigation, footer, homepage, reusable components, and placeholder pages for every sitemap item.
4. **Authentication and RBAC:** Implement secure login, session/token strategy, role middleware, admin bootstrap, and tests.
5. **CMS and content modules:** Pages, blogs, news, awards, impact, gallery, events/webinars.
6. **Business workflows:** Books/catalogue, cart/orders/payments; coaching enquiries; tour enquiries.
7. **Careers:** Departments, openings, applications, secure resume uploads, HR workflow.
8. **Admin dashboard:** CRUD, filters, pagination, audit log, validation, permission tests.
9. **Quality:** Unit/integration/E2E tests, accessibility, responsive QA, security review, performance, SEO.
10. **Release:** Production environment setup, storage/email/payment provider configuration, deployment, backups, monitoring, and handover documentation.

At the end of each phase:
- Summarize files created/changed.
- Explain important implementation decisions.
- Provide exact commands to run and test.
- Report tests actually executed and their results.
- List remaining issues and the next phase.
- Do not claim a feature works unless it has been implemented and tested.

## 12. Acceptance criteria

The project is not complete until:

- Every sitemap section in the reference image has a discoverable public page or clearly explained submenu.
- The site works on mobile, tablet, and desktop.
- Public content is database-backed where appropriate.
- Admin/editor/HR permissions are enforced by backend middleware and tested.
- CRUD operations work for required content types.
- Forms validate input and show success/error states.
- Book ordering and payment flow work in sandbox mode with server-side verification, if commerce is enabled.
- Event registration, coaching enquiry, tour enquiry, and job application workflows can be submitted and managed.
- File uploads are restricted and safely stored.
- SEO basics, accessibility, and security controls are in place.
- README includes setup, environment variables, scripts, test instructions, deployment notes, and known limitations.
- No fake business facts, credentials, metrics, testimonials, or payment confirmations are present.

## 13. First action

Start with Phase 1 only. Inspect the existing project files and the supplied reference image. Then return:
1. A sitemap mapping every image requirement to a page/menu item.
2. A proposed user journey for visitors, customers, editors, HR, and administrators.
3. The architecture and initial folder structure.
4. A list of organization details that must be supplied later.
5. A phased implementation checklist.

Do not begin coding Phase 2 until the Phase 1 plan is clear. If a detail is unknown, use a labeled placeholder and continue rather than inventing it.
