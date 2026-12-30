import { Link, useParams } from 'react-router-dom';
import { NoticeBanner } from '../components/common/NoticeBanner';
import { PlaceholderImage } from '../components/common/PlaceholderImage';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { IMPACT_CATEGORIES } from '../data/sitemap';

export function ImpactPage() {
  const { category } = useParams();
  const active = IMPACT_CATEGORIES.find((item) => item.slug === category);

  return (
    <div>
      <section className="bg-executive-band border-b border-navy-800/80 py-12 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={
              active
                ? [{ label: 'Our Impact', to: '/impact' }, { label: active.label }]
                : [{ label: 'Our Impact' }]
            }
          />
          <div className="mt-6 inline-flex items-center gap-2.5">
            <span aria-hidden="true" className="h-0.5 w-6 rounded-full bg-gold-400" />
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-300">
              Our Impact
            </p>
          </div>
          <h1 className="mt-2.5 text-3xl font-bold tracking-tight sm:text-4xl">
            {active ? active.label : 'Six Areas of Impact'}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300">
            {active
              ? active.description
              : 'Explore the six impact pillars outlined for the organization: Employment, Entrepreneurship, Financial Literacy, Skill Development, Technology, and Social Contribution.'}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-8 px-4 py-12 sm:px-6 lg:px-8">
        <NoticeBanner variant="warning" title="Verification requirement:">
          Numeric impact metrics are intentionally omitted until entered and verified by an
          authorized administrator in the CMS (Phase 5).
        </NoticeBanner>

        <nav aria-label="Impact categories" className="flex flex-wrap gap-2">
          <Link
            to="/impact"
            aria-current={!active ? 'page' : undefined}
            className={`inline-flex min-h-10 items-center rounded-full border px-4 py-1.5 text-sm font-medium transition-colors duration-150 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-900 ${
              !active
                ? 'border-navy-950 bg-navy-950 text-white shadow-xs'
                : 'border-slate-300 bg-white text-slate-700 hover:border-navy-800 hover:text-navy-950'
            }`}
          >
            All Areas
          </Link>
          {IMPACT_CATEGORIES.map((item) => {
            const isSelected = active?.slug === item.slug;
            return (
              <Link
                key={item.slug}
                to={`/impact/${item.slug}`}
                aria-current={isSelected ? 'page' : undefined}
                className={`inline-flex min-h-10 items-center rounded-full border px-4 py-1.5 text-sm font-medium transition-colors duration-150 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-900 ${
                  isSelected
                    ? 'border-navy-950 bg-navy-950 text-white shadow-xs'
                    : 'border-slate-300 bg-white text-slate-700 hover:border-navy-800 hover:text-navy-950'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {active ? (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8 lg:col-span-8">
              <h2 className="text-xl font-bold text-navy-950">{active.label} Initiatives</h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">{active.description}</p>
              <div className="mt-6 rounded-lg border border-dashed border-slate-300 bg-slate-50/70 p-6 text-sm text-slate-600">
                Verified case studies, programmes, and administrator-approved metrics for{' '}
                <strong>{active.label}</strong> will be rendered here once connected to the database.
              </div>
            </section>
            <aside className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs lg:col-span-4">
              <PlaceholderImage label={`${active.label} — Replace with approved image`} />
            </aside>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {IMPACT_CATEGORIES.map((item, idx) => (
              <Link
                key={item.slug}
                to={`/impact/${item.slug}`}
                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-all duration-200 motion-reduce:transition-none hover:-translate-y-0.5 hover:border-navy-800 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-900"
              >
                <div>
                  <span className="inline-flex rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-bold tracking-wider text-navy-900">
                    PILLAR {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h2 className="mt-3 text-lg font-semibold text-navy-950 group-hover:text-navy-800">
                    {item.label}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-600">
                  <span>View {item.label}</span>
                  <svg
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transition-none"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M3 10a.75.75 0 0 1 .75-.75h10.638L10.23 5.29a.75.75 0 1 1 1.04-1.08l5.5 5.25a.75.75 0 0 1 0 1.08l-5.5 5.25a.75.75 0 1 1-1.04-1.08l4.158-3.96H3.75A.75.75 0 0 1 3 10Z"
                      clipRule="evenodd"
                    />
                  </svg>
                </span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
