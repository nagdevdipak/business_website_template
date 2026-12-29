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
      className={compact ? 'border-t border-slate-200 bg-slate-50 py-10' : 'bg-navy-950 py-16 text-white'}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p
              className={`text-xs font-semibold uppercase tracking-[0.14em] ${
                compact ? 'text-accent-600' : 'text-amber-400'
              }`}
            >
              Explore Us
            </p>
            <h2
              className={`mt-1 text-xl font-bold tracking-tight sm:text-2xl ${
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

        <ol className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {EXPLORE_JOURNEY.map((step, index) => {
            const isCurrent = currentIndex === index;
            const cardClass = compact
              ? isCurrent
                ? 'border-navy-900 bg-navy-900 text-white'
                : 'border-slate-200 bg-white text-slate-900 hover:border-navy-800'
              : 'border-navy-800 bg-navy-900/70 text-white hover:border-amber-400/70 hover:bg-navy-800';

            return (
              <li key={step.to}>
                <Link
                  to={step.to}
                  aria-current={isCurrent ? 'step' : undefined}
                  className={`flex h-full flex-col justify-between rounded-lg border p-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 ${cardClass}`}
                >
                  <span
                    className={`text-xs font-semibold ${
                      compact
                        ? isCurrent
                          ? 'text-amber-300'
                          : 'text-slate-400'
                        : 'text-amber-400'
                    }`}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="mt-2">
                    <div className="text-sm font-semibold leading-snug">{step.label}</div>
                    <div
                      className={`mt-1 text-xs ${
                        compact
                          ? isCurrent
                            ? 'text-slate-200'
                            : 'text-slate-500'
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
