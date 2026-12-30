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
      <section className="bg-executive-band border-b border-navy-800/80 py-12 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: spec.eyebrow }, { label: spec.title }]} />
          <div className="mt-6 inline-flex items-center gap-2.5">
            <span aria-hidden="true" className="h-0.5 w-6 rounded-full bg-gold-400" />
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-300">
              {spec.eyebrow}
            </p>
          </div>
          <h1 className="mt-2.5 max-w-4xl text-3xl font-bold tracking-tight sm:text-4xl">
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
                className="rounded-xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8"
              >
                <h2 className="text-xl font-bold text-navy-950">{section.heading}</h2>
                <p className="mt-3 text-base leading-relaxed text-slate-600">{section.body}</p>
                {section.items && section.items.length > 0 && (
                  <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
                    {section.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 rounded-lg border border-slate-200/80 bg-slate-50/70 px-4 py-3"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-400"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs">
              <PlaceholderImage label="Replace with approved section image" aspect="video" />
            </div>

            {spec.relatedLinks && spec.relatedLinks.length > 0 && (
              <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-2xs">
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                  Related Pages
                </h3>
                <ul className="mt-4 space-y-2">
                  {spec.relatedLinks.map((link) => (
                    <li key={link.to}>
                      <Link
                        to={link.to}
                        className="group flex min-h-11 items-center justify-between rounded-lg border border-slate-200/80 px-3.5 py-2.5 text-sm font-medium text-navy-950 transition-colors duration-150 motion-reduce:transition-none hover:border-navy-800 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-900"
                      >
                        <span>{link.label}</span>
                        <svg
                          className="h-4 w-4 text-slate-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-navy-950 motion-reduce:transition-none"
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
