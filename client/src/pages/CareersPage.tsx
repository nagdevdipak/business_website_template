import { Link } from 'react-router-dom';
import { NoticeBanner } from '../components/common/NoticeBanner';
import { PlaceholderImage } from '../components/common/PlaceholderImage';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';

export type CareersSection = 'overview' | 'openings' | 'departments' | 'benefits' | 'apply';

interface CareersPageProps {
  section?: CareersSection;
}

const TABS: { key: CareersSection; label: string; to: string }[] = [
  { key: 'overview', label: 'Join Our Team', to: '/careers' },
  { key: 'openings', label: 'Current Openings', to: '/careers/openings' },
  { key: 'departments', label: 'Departments', to: '/careers/departments' },
  { key: 'benefits', label: 'Employee Benefits', to: '/careers/benefits' },
  { key: 'apply', label: 'Apply Now', to: '/careers/apply' },
];

export function CareersPage({ section = 'overview' }: CareersPageProps) {
  const activeTab = TABS.find((t) => t.key === section) ?? TABS[0];

  return (
    <div>
      <section className="bg-navy-950 py-12 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={
              section === 'overview'
                ? [{ label: 'Careers' }]
                : [{ label: 'Careers', to: '/careers' }, { label: activeTab.label }]
            }
          />
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-amber-400">
            Careers
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{activeTab.label}</h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300">
            Replace with approved overview of workplace culture, growth opportunities, and hiring
            principles.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-8 px-4 py-12 sm:px-6 lg:px-8">
        <NoticeBanner title="Recruitment module:">
          Department management, job listings, resume uploads, and HR review workflows will be
          connected in Phase 7.
        </NoticeBanner>

        <nav aria-label="Careers sections" className="flex flex-wrap gap-2">
          {TABS.map((tab) => (
            <Link
              key={tab.key}
              to={tab.to}
              className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
                tab.key === section
                  ? 'border-navy-950 bg-navy-950 text-white'
                  : 'border-slate-300 bg-white text-slate-700 hover:border-navy-800'
              }`}
            >
              {tab.label}
            </Link>
          ))}
        </nav>

        {section === 'overview' && (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <section className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
                <h2 className="text-xl font-bold text-navy-950">Why Join Our Team</h2>
                <p className="mt-3 text-base leading-relaxed text-slate-600">
                  Replace with approved culture highlights, learning environment, and leadership
                  values. No staff profiles or hiring claims have been fabricated.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    to="/careers/openings"
                    className="rounded-md bg-navy-950 px-4 py-2.5 text-sm font-semibold text-white hover:bg-navy-800"
                  >
                    Explore Current Openings
                  </Link>
                  <Link
                    to="/careers/apply"
                    className="rounded-md border border-slate-300 px-4 py-2.5 text-sm font-semibold text-navy-950 hover:bg-slate-50"
                  >
                    Apply Now
                  </Link>
                </div>
              </section>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5">
              <PlaceholderImage label="Team & workplace — Replace with approved photo" />
            </div>
          </div>
        )}

        {section === 'openings' && (
          <section className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
            <h2 className="text-xl font-bold text-navy-950">Current Openings</h2>
            <p className="mt-3 text-base text-slate-600">
              No openings are currently listed. Once HR publishes roles in Phase 7, positions will
              appear here with department, location, work mode, employment type, and application
              deadlines.
            </p>
          </section>
        )}

        {section === 'departments' && (
          <section className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
            <h2 className="text-xl font-bold text-navy-950">Departments</h2>
            <p className="mt-3 text-base text-slate-600">
              Department listings managed by HR will display here once approved by the organization.
            </p>
          </section>
        )}

        {section === 'benefits' && (
          <section className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
            <h2 className="text-xl font-bold text-navy-950">Employee Benefits</h2>
            <p className="mt-3 text-base text-slate-600">
              Replace with verified employee benefits and workplace policies approved by HR and
              leadership.
            </p>
          </section>
        )}

        {section === 'apply' && (
          <section className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
            <h2 className="text-xl font-bold text-navy-950">Apply Now</h2>
            <p className="mt-3 text-base text-slate-600">
              The full application form with secure resume upload validation, privacy consent, and
              HR tracking will be enabled in Phase 7. In the meantime, please reach out through the{' '}
              <Link to="/contact" className="font-semibold text-accent-600 underline">
                Contact Us
              </Link>{' '}
              page once live.
            </p>
          </section>
        )}
      </div>
    </div>
  );
}
