import { Link } from 'react-router-dom';
import { FOOTER_COLUMNS, ORG_PLACEHOLDER } from '../../data/sitemap';
import { BrandLogo } from '../common/BrandLogo';

export function Footer() {
  return (
    <footer className="border-t-2 border-t-gold-400/70 bg-navy-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link
              to="/"
              className="inline-flex items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-300"
            >
              <BrandLogo className="h-11 w-11 ring-1 ring-white/15" />
              <span className="font-display text-base font-bold text-white">
                {ORG_PLACEHOLDER.name}
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              {ORG_PLACEHOLDER.tagline}
            </p>
            <dl className="mt-6 space-y-2.5 rounded-xl border border-navy-800 bg-navy-900/60 p-4 text-xs text-slate-300">
              <div>
                <dt className="inline font-semibold text-gold-300">Email: </dt>
                <dd className="inline">{ORG_PLACEHOLDER.email}</dd>
              </div>
              <div>
                <dt className="inline font-semibold text-gold-300">Phone: </dt>
                <dd className="inline">{ORG_PLACEHOLDER.phone}</dd>
              </div>
              <div>
                <dt className="inline font-semibold text-gold-300">Address: </dt>
                <dd className="inline">{ORG_PLACEHOLDER.address}</dd>
              </div>
            </dl>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.heading}>
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-300">
                  {col.heading}
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {col.links.map((link) => (
                    <li key={link.to}>
                      <Link
                        to={link.to}
                        className="text-slate-300 transition-colors duration-150 motion-reduce:transition-none hover:text-white focus-visible:rounded-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-300"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-navy-800/90 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {ORG_PLACEHOLDER.name}. Replace with approved legal entity
            name and copyright notice.
          </p>
          <p className="text-slate-400">
            Legal policies (Privacy, Terms, Refund/Shipping) to be linked once approved by the
            organization.
          </p>
        </div>
      </div>
    </footer>
  );
}
