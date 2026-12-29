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
      <section className="bg-navy-950 py-12 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={
              active
                ? [{ label: 'Our Impact', to: '/impact' }, { label: active.label }]
                : [{ label: 'Our Impact' }]
            }
          />
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-amber-400">
            Our Impact
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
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
            className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
              !active
                ? 'border-navy-950 bg-navy-950 text-white'
                : 'border-slate-300 bg-white text-slate-700 hover:border-navy-800'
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
                className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
                  isSelected
                    ? 'border-navy-950 bg-navy-950 text-white'
                    : 'border-slate-300 bg-white text-slate-700 hover:border-navy-800'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {active ? (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <section className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-8">
              <h2 className="text-xl font-bold text-navy-950">{active.label} Initiatives</h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">{active.description}</p>
              <div className="mt-6 rounded-lg border border-dashed border-slate-300 bg-slate-50 p-6 text-sm text-slate-600">
                Verified case studies, programmes, and administrator-approved metrics for{' '}
                <strong>{active.label}</strong> will be rendered here once connected to the database.
              </div>
            </section>
            <aside className="rounded-xl border border-slate-200 bg-white p-5 lg:col-span-4">
              <PlaceholderImage label={`${active.label} — Replace with approved image`} />
            </aside>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {IMPACT_CATEGORIES.map((item) => (
              <Link
                key={item.slug}
                to={`/impact/${item.slug}`}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-colors hover:border-navy-800"
              >
                <div>
                  <h2 className="text-lg font-semibold text-navy-950">{item.label}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
                </div>
                <span className="mt-5 text-sm font-semibold text-accent-600">
                  View {item.label} →
                </span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
