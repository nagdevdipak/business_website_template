import { Link } from 'react-router-dom';
import { FOOTER_COLUMNS, ORG_PLACEHOLDER } from '../../data/sitemap';

export function Footer() {
  return (
    <footer className="bg-navy-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy-800 text-xs font-bold tracking-wider text-amber-400"
              >
                LOGO
              </span>
              <span className="text-base font-bold text-white">{ORG_PLACEHOLDER.name}</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              {ORG_PLACEHOLDER.tagline}
            </p>
            <dl className="mt-6 space-y-2 text-xs text-slate-400">
              <div>
                <dt className="inline font-semibold text-slate-300">Email: </dt>
                <dd className="inline">{ORG_PLACEHOLDER.email}</dd>
              </div>
              <div>
                <dt className="inline font-semibold text-slate-300">Phone: </dt>
                <dd className="inline">{ORG_PLACEHOLDER.phone}</dd>
              </div>
              <div>
                <dt className="inline font-semibold text-slate-300">Address: </dt>
                <dd className="inline">{ORG_PLACEHOLDER.address}</dd>
              </div>
            </dl>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.heading}>
                <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-amber-400">
                  {col.heading}
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {col.links.map((link) => (
                    <li key={link.to}>
                      <Link
                        to={link.to}
                        className="text-slate-300 transition-colors hover:text-white focus-visible:underline"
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

        <div className="mt-12 flex flex-col gap-4 border-t border-navy-800 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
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
