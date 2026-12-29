import { Link } from 'react-router-dom';
import { JourneyStrip } from '../components/common/JourneyStrip';
import { NoticeBanner } from '../components/common/NoticeBanner';
import { PlaceholderImage } from '../components/common/PlaceholderImage';
import { SectionHeading } from '../components/common/SectionHeading';
import { IMPACT_CATEGORIES, ORG_PLACEHOLDER, PRIMARY_NAV_GROUPS } from '../data/sitemap';

const OFFERING_ITEMS = PRIMARY_NAV_GROUPS.find((g) => g.id === 'offerings')?.items ?? [];

export function HomePage() {
  return (
    <div>
      {/* Hero section */}
      <section className="bg-navy-950 text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-24">
          <div className="lg:col-span-7">
            <span className="inline-flex rounded-full border border-amber-400/40 bg-amber-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-amber-300">
              Official Business Ecosystem
            </span>
            <h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
              {ORG_PLACEHOLDER.name}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {ORG_PLACEHOLDER.tagline}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/who-we-are"
                className="rounded-md bg-amber-500 px-5 py-3 text-sm font-semibold text-navy-950 transition-colors hover:bg-amber-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
              >
                Explore Who We Are
              </Link>
              <Link
                to="/books"
                className="rounded-md border border-slate-500 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-navy-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Browse Books
              </Link>
              <Link
                to="/contact"
                className="rounded-md border border-navy-700 bg-navy-900 px-5 py-3 text-sm font-semibold text-slate-200 transition-colors hover:bg-navy-800 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Contact Us
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-navy-800 bg-navy-900/60 p-4">
              <PlaceholderImage
                label="Hero visual — Replace with approved organization image"
                aspect="video"
                className="border-navy-700 bg-navy-900 text-slate-300"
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
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Who We Are"
              title="Building a Purpose-Driven Ecosystem"
              description="Replace with approved overview of the organization, its leadership, philosophy, and how each initiative supports customers, partners, and communities."
            />
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/business-ecosystem"
                className="rounded-md bg-navy-950 px-4 py-2.5 text-sm font-semibold text-white hover:bg-navy-800"
              >
                Our Business Ecosystem
              </Link>
              <Link
                to="/founder-cmd"
                className="rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-navy-950 hover:bg-slate-50"
              >
                Founder / CMD
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6">
            <PlaceholderImage label="Organization overview image — Replace with approved photo" />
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
            {OFFERING_ITEMS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-6 transition-colors hover:border-navy-800 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-900"
              >
                <div>
                  <h3 className="text-lg font-semibold text-navy-950 group-hover:text-navy-800">
                    {item.label}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-600">
                  Learn more
                  <span aria-hidden="true">→</span>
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
              className="shrink-0 text-sm font-semibold text-navy-950 underline decoration-slate-300 underline-offset-4 hover:decoration-navy-950"
            >
              View Impact Overview
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {IMPACT_CATEGORIES.map((category) => (
              <Link
                key={category.slug}
                to={`/impact/${category.slug}`}
                className="rounded-xl border border-slate-200 bg-white p-6 transition-colors hover:border-navy-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-900"
              >
                <h3 className="text-base font-semibold text-navy-950">{category.label}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {category.description}
                </p>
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
            <article className="flex flex-col rounded-xl border border-slate-200 bg-slate-50 p-6">
              <PlaceholderImage label="Featured book cover placeholder" aspect="video" />
              <h3 className="mt-5 text-lg font-semibold text-navy-950">Featured Books</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                Books authored by Dr. D. D. Dhongade Patil will appear here once added to the
                catalogue.
              </p>
              <Link
                to="/books"
                className="mt-5 text-sm font-semibold text-accent-600 hover:underline"
              >
                Go to Book Selling →
              </Link>
            </article>

            <article className="flex flex-col rounded-xl border border-slate-200 bg-slate-50 p-6">
              <PlaceholderImage label="Event / webinar banner placeholder" aspect="video" />
              <h3 className="mt-5 text-lg font-semibold text-navy-950">Upcoming Webinars</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                Confirmed live webinar schedules and registration links will display here from the
                events module.
              </p>
              <Link
                to="/webinars"
                className="mt-5 text-sm font-semibold text-accent-600 hover:underline"
              >
                View Live Webinars →
              </Link>
            </article>

            <article className="flex flex-col rounded-xl border border-slate-200 bg-slate-50 p-6">
              <PlaceholderImage label="News article image placeholder" aspect="video" />
              <h3 className="mt-5 text-lg font-semibold text-navy-950">Latest News & Updates</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                Official announcements and media updates published by authorized editors will show
                here.
              </p>
              <Link
                to="/news"
                className="mt-5 text-sm font-semibold text-accent-600 hover:underline"
              >
                Read News & Updates →
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* Gallery preview & Careers CTA */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-8">
            <SectionHeading
              eyebrow="Media & Gallery"
              title="Moments Across Events & Teams"
              description="Categorized photos and videos covering Events, Awards, Business Events, Team, and Media Coverage."
            />
            <div className="mt-6 grid grid-cols-2 gap-3">
              <PlaceholderImage label="Gallery item 1" aspect="square" />
              <PlaceholderImage label="Gallery item 2" aspect="square" />
            </div>
            <Link
              to="/gallery"
              className="mt-6 inline-flex rounded-md bg-navy-950 px-4 py-2.5 text-sm font-semibold text-white hover:bg-navy-800"
            >
              Browse Media & Gallery
            </Link>
          </div>

          <div className="flex flex-col justify-between rounded-2xl bg-navy-900 p-8 text-white">
            <div>
              <SectionHeading
                tone="dark"
                eyebrow="Careers"
                title="Join Our Team"
                description="Explore open roles, departments, and approved employee benefits across the organization."
              />
              <ul className="mt-6 grid grid-cols-1 gap-2.5 text-sm text-slate-200 sm:grid-cols-2">
                <li>• Current Openings</li>
                <li>• Departments</li>
                <li>• Employee Benefits</li>
                <li>• Apply Now</li>
              </ul>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/careers/openings"
                className="rounded-md bg-amber-500 px-4 py-2.5 text-sm font-semibold text-navy-950 hover:bg-amber-400"
              >
                View Current Openings
              </Link>
              <Link
                to="/careers/apply"
                className="rounded-md border border-slate-400 px-4 py-2.5 text-sm font-semibold text-white hover:bg-navy-800"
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
