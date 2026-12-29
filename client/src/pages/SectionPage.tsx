import { Link } from 'react-router-dom';
import { JourneyStrip } from '../components/common/JourneyStrip';
import { NoticeBanner } from '../components/common/NoticeBanner';
import { PlaceholderImage } from '../components/common/PlaceholderImage';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import type { PageContentSpec } from '../data/sitemap';

interface SectionPageProps {
  spec: PageContentSpec;
}

export function SectionPage({ spec }: SectionPageProps) {
  return (
    <div>
      <section className="bg-navy-950 py-12 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: spec.eyebrow }, { label: spec.title }]} />
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-amber-400">
            {spec.eyebrow}
          </p>
          <h1 className="mt-2 max-w-4xl text-3xl font-bold tracking-tight sm:text-4xl">
            {spec.title}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300">{spec.lead}</p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-8 px-4 py-12 sm:px-6 lg:px-8">
        <NoticeBanner title="Placeholder page:">{spec.phaseNote}</NoticeBanner>

        {spec.disclaimer && (
          <NoticeBanner variant="warning" title="Important notice:">
            {spec.disclaimer}
          </NoticeBanner>
        )}

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            {spec.sections.map((section) => (
              <section
                key={section.heading}
                className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8"
              >
                <h2 className="text-xl font-bold text-navy-950">{section.heading}</h2>
                <p className="mt-3 text-base leading-relaxed text-slate-600">{section.body}</p>
                {section.items && section.items.length > 0 && (
                  <ul className="mt-4 space-y-2 text-sm text-slate-700">
                    {section.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-lg border border-slate-100 bg-slate-50 px-4 py-2.5"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <PlaceholderImage label="Replace with approved section image" aspect="video" />
            </div>

            {spec.relatedLinks && spec.relatedLinks.length > 0 && (
              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
                  Related Pages
                </h3>
                <ul className="mt-4 space-y-2">
                  {spec.relatedLinks.map((link) => (
                    <li key={link.to}>
                      <Link
                        to={link.to}
                        className="flex items-center justify-between rounded-lg border border-slate-100 px-3 py-2 text-sm font-medium text-navy-950 transition-colors hover:border-navy-800 hover:bg-slate-50"
                      >
                        <span>{link.label}</span>
                        <span aria-hidden="true" className="text-slate-400">
                          →
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </div>

      {spec.journeyIndex !== undefined && <JourneyStrip currentIndex={spec.journeyIndex} compact />}
    </div>
  );
}
