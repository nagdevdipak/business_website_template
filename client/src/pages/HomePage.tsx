import { Link } from 'react-router-dom';
import { JourneyStrip } from '../components/common/JourneyStrip';
import { NoticeBanner } from '../components/common/NoticeBanner';
import { PlaceholderImage } from '../components/common/PlaceholderImage';
import { SectionHeading } from '../components/common/SectionHeading';
import { IMPACT_CATEGORIES, ORG_PLACEHOLDER, PRIMARY_NAV_GROUPS } from '../data/sitemap';

const OFFERING_ITEMS = PRIMARY_NAV_GROUPS.find((g) => g.id === 'offerings')?.items ?? [];

function ArrowRightIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M3 10a.75.75 0 0 1 .75-.75h10.638L10.23 5.29a.75.75 0 1 1 1.04-1.08l5.5 5.25a.75.75 0 0 1 0 1.08l-5.5 5.25a.75.75 0 1 1-1.04-1.08l4.158-3.96H3.75A.75.75 0 0 1 3 10Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export function HomePage() {
  return (
    <div>
      {/* Hero section */}
      <section className="bg-executive-hero relative overflow-hidden border-b border-navy-800/80 text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-24">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-gold-400/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-gold-300">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-gold-400" />
              Official Business Ecosystem
            </span>
            <h1 className="mt-6 text-3xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl">
              {ORG_PLACEHOLDER.name}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {ORG_PLACEHOLDER.tagline}
            </p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link
                to="/who-we-are"
                className="inline-flex items-center gap-2 rounded-lg bg-gold-400 px-5 py-3 text-sm font-semibold text-navy-950 shadow-sm transition-colors duration-200 motion-reduce:transition-none hover:bg-gold-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-300"
              >
                <span>Explore Who We Are</span>
                <ArrowRightIcon />
              </Link>
              <Link
                to="/books"
                className="inline-flex items-center rounded-lg border border-slate-400/70 bg-navy-900/40 px-5 py-3 text-sm font-semibold text-white transition-colors duration-200 motion-reduce:transition-none hover:border-gold-300 hover:bg-navy-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Browse Books
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center rounded-lg border border-navy-700 bg-navy-900/80 px-5 py-3 text-sm font-semibold text-slate-200 transition-colors duration-200 motion-reduce:transition-none hover:bg-navy-800 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Contact Us
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-gold-400/25 bg-navy-900/70 p-3.5 shadow-2xl ring-1 ring-white/10">
              <PlaceholderImage
                label="Hero visual — Replace with approved organization image"
                aspect="video"
                className="border-navy-700/80 bg-navy-950/70 text-slate-300"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Notice for placeholder phase */}
      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <NoticeBanner title="Phase 3 Public Shell:">
          All navigation, sitemap pages, and responsive layouts are active. Labels in brackets mark
          content awaiting approved organization copy, imagery, or database connection in Phases 5–7.
        </NoticeBanner>
      </div>

      {/* Organization introduction */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Who We Are"
              title="Building a Purpose-Driven Ecosystem"
              description="Replace with approved overview of the organization, its leadership, philosophy, and how each initiative supports customers, partners, and communities."
            />
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/business-ecosystem"
                className="inline-flex items-center gap-2 rounded-lg bg-navy-950 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-200 motion-reduce:transition-none hover:bg-navy-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-900"
              >
                <span>Our Business Ecosystem</span>
                <ArrowRightIcon />
              </Link>
              <Link
                to="/founder-cmd"
                className="inline-flex items-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-navy-950 transition-colors duration-200 motion-reduce:transition-none hover:border-navy-800 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-900"
              >
                Founder / CMD
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-xs">
              <PlaceholderImage label="Organization overview image — Replace with approved photo" />
            </div>
          </div>
        </div>
      </section>

      {/* Key offerings */}
      <section className="border-y border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Business & Knowledge Offerings"
            title="Explore Our Offerings"
            description="Structured access to books by Dr. D. D. Dhongade Patil, blogs, live webinars, life coaching, foreign tours, and verified awards."
          />
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {OFFERING_ITEMS.map((item, idx) => (
              <Link
                key={item.to}
                to={item.to}
                className="group flex flex-col justify-between rounded-xl border border-slate-200 border-t-2 border-t-gold-400/70 bg-slate-50/70 p-6 transition-all duration-200 motion-reduce:transition-none hover:-translate-y-0.5 hover:border-navy-800 hover:border-t-navy-950 hover:bg-white hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-900"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-widest text-accent-600">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-full bg-gold-400/60 transition-colors group-hover:bg-accent-600"
                    />
                  </div>
                  <h3 className="mt-3 text-lg font-semibold text-navy-950 group-hover:text-navy-800">
                    {item.label}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-600">
                  <span>Learn more</span>
                  <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Our Impact */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Our Impact"
              title="Six Core Areas of Contribution"
              description="No sample statistics are displayed. Verified metrics will be published by authorized administrators."
            />
            <Link
              to="/impact"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-md text-sm font-semibold text-navy-950 underline decoration-gold-400 decoration-2 underline-offset-4 transition-colors hover:text-navy-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-900"
            >
              <span>View Impact Overview</span>
              <ArrowRightIcon />
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {IMPACT_CATEGORIES.map((category, idx) => (
              <Link
                key={category.slug}
                to={`/impact/${category.slug}`}
                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-all duration-200 motion-reduce:transition-none hover:-translate-y-0.5 hover:border-navy-800 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-900"
              >
                <div>
                  <span className="inline-flex rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-bold tracking-wider text-navy-900">
                    PILLAR {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-3 text-base font-semibold text-navy-950 group-hover:text-navy-800">
                    {category.label}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {category.description}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-accent-600">
                  <span>Explore pillar</span>
                  <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Our Journey / Explore Us */}
      <JourneyStrip />

      {/* Featured Books, Upcoming Events, Latest News placeholders */}
      <section className="border-b border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Content Highlights"
            title="Books, Events & Latest Updates"
            description="Dynamic feeds will populate automatically once CMS and catalogue modules go live in Phases 5 and 6."
          />
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            <article className="flex flex-col rounded-xl border border-slate-200 bg-slate-50/70 p-6 transition-shadow duration-200 hover:shadow-sm">
              <PlaceholderImage label="Featured book cover placeholder" aspect="video" />
              <h3 className="mt-5 text-lg font-semibold text-navy-950">Featured Books</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                Books authored by Dr. D. D. Dhongade Patil will appear here once added to the
                catalogue.
              </p>
              <Link
                to="/books"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-600 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-900"
              >
                <span>Go to Book Selling</span>
                <ArrowRightIcon />
              </Link>
            </article>

            <article className="flex flex-col rounded-xl border border-slate-200 bg-slate-50/70 p-6 transition-shadow duration-200 hover:shadow-sm">
              <PlaceholderImage label="Event / webinar banner placeholder" aspect="video" />
              <h3 className="mt-5 text-lg font-semibold text-navy-950">Upcoming Webinars</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                Confirmed live webinar schedules and registration links will display here from the
                events module.
              </p>
              <Link
                to="/webinars"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-600 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-900"
              >
                <span>View Live Webinars</span>
                <ArrowRightIcon />
              </Link>
            </article>

            <article className="flex flex-col rounded-xl border border-slate-200 bg-slate-50/70 p-6 transition-shadow duration-200 hover:shadow-sm">
              <PlaceholderImage label="News article image placeholder" aspect="video" />
              <h3 className="mt-5 text-lg font-semibold text-navy-950">Latest News & Updates</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                Official announcements and media updates published by authorized editors will show
                here.
              </p>
              <Link
                to="/news"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-600 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-900"
              >
                <span>Read News & Updates</span>
                <ArrowRightIcon />
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* Gallery preview & Careers CTA */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-8 shadow-2xs">
            <div>
              <SectionHeading
                eyebrow="Media & Gallery"
                title="Moments Across Events & Teams"
                description="Categorized photos and videos covering Events, Awards, Business Events, Team, and Media Coverage."
              />
              <div className="mt-6 grid grid-cols-2 gap-3.5">
                <PlaceholderImage label="Gallery item 1" aspect="square" />
                <PlaceholderImage label="Gallery item 2" aspect="square" />
              </div>
            </div>
            <Link
              to="/gallery"
              className="mt-7 inline-flex w-fit items-center gap-2 rounded-lg bg-navy-950 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-200 motion-reduce:transition-none hover:bg-navy-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-900"
            >
              <span>Browse Media & Gallery</span>
              <ArrowRightIcon />
            </Link>
          </div>

          <div className="bg-executive-band flex flex-col justify-between rounded-2xl border border-navy-800 p-8 text-white shadow-sm">
            <div>
              <SectionHeading
                tone="dark"
                eyebrow="Careers"
                title="Join Our Team"
                description="Explore open roles, departments, and approved employee benefits across the organization."
              />
              <ul className="mt-6 grid grid-cols-1 gap-3 text-sm text-slate-200 sm:grid-cols-2">
                {['Current Openings', 'Departments', 'Employee Benefits', 'Apply Now'].map(
                  (label) => (
                    <li key={label} className="flex items-center gap-2">
                      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-gold-400" />
                      <span>{label}</span>
                    </li>
                  ),
                )}
              </ul>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/careers/openings"
                className="inline-flex items-center gap-2 rounded-lg bg-gold-400 px-5 py-2.5 text-sm font-semibold text-navy-950 transition-colors duration-200 motion-reduce:transition-none hover:bg-gold-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-300"
              >
                <span>View Current Openings</span>
                <ArrowRightIcon />
              </Link>
              <Link
                to="/careers/apply"
                className="inline-flex items-center rounded-lg border border-slate-400/70 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-200 motion-reduce:transition-none hover:border-gold-300 hover:bg-navy-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Apply Now
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
