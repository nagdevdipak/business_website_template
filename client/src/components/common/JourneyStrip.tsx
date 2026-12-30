import { Link } from 'react-router-dom';
import { EXPLORE_JOURNEY } from '../../data/sitemap';

interface JourneyStripProps {
  currentIndex?: number;
  compact?: boolean;
}

export function JourneyStrip({ currentIndex, compact = false }: JourneyStripProps) {
  return (
    <section
      aria-label="Our Journey — Explore Us"
      className={
        compact
          ? 'border-t border-slate-200 bg-slate-50 py-12'
          : 'bg-executive-band py-16 text-white sm:py-20'
      }
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className={`h-0.5 w-6 rounded-full ${compact ? 'bg-accent-600' : 'bg-gold-400'}`}
              />
              <p
                className={`text-xs font-semibold uppercase tracking-[0.16em] ${
                  compact ? 'text-accent-600' : 'text-gold-300'
                }`}
              >
                Explore Us
              </p>
            </div>
            <h2
              className={`mt-2 text-2xl font-bold tracking-tight sm:text-3xl ${
                compact ? 'text-navy-950' : 'text-white'
              }`}
            >
              Our Journey
            </h2>
          </div>
          <p className={`text-sm ${compact ? 'text-slate-600' : 'text-slate-300'}`}>
            Follow the organization flow from overview to contact.
          </p>
        </div>

        <ol className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
          {EXPLORE_JOURNEY.map((step, index) => {
            const isCurrent = currentIndex === index;
            const cardClass = compact
              ? isCurrent
                ? 'border-navy-950 bg-navy-950 text-white shadow-sm ring-1 ring-gold-400/40'
                : 'border-slate-200 bg-white text-slate-900 hover:border-navy-800 hover:shadow-xs'
              : 'border-navy-800/90 bg-navy-900/75 text-white hover:border-gold-400/70 hover:bg-navy-800/90';

            return (
              <li key={step.to}>
                <Link
                  to={step.to}
                  aria-current={isCurrent ? 'step' : undefined}
                  className={`group flex h-full flex-col justify-between rounded-xl border p-4 transition-all duration-200 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 ${
                    compact ? 'focus-visible:outline-navy-900' : 'focus-visible:outline-gold-300'
                  } ${cardClass}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex h-6 min-w-6 items-center justify-center rounded-md px-1.5 text-[11px] font-bold tracking-wider ${
                        compact
                          ? isCurrent
                            ? 'bg-gold-400/20 text-gold-300'
                            : 'bg-slate-100 text-slate-600 group-hover:bg-navy-950 group-hover:text-white'
                          : 'bg-gold-400/15 text-gold-300'
                      }`}
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <svg
                      className={`h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none ${
                        compact
                          ? isCurrent
                            ? 'text-gold-300'
                            : 'text-slate-400 group-hover:text-navy-950'
                          : 'text-slate-400 group-hover:text-gold-300'
                      }`}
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
                  </div>
                  <div className="mt-3">
                    <div className="text-sm font-semibold leading-snug">{step.label}</div>
                    <div
                      className={`mt-1 text-xs ${
                        compact
                          ? isCurrent
                            ? 'text-slate-200'
                            : 'text-slate-600'
                          : 'text-slate-300'
                      }`}
                    >
                      {step.summary}
                    </div>
                  </div>
                </Link>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
