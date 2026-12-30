import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center px-4 py-24 text-center sm:px-6 lg:px-8">
      <span className="inline-flex items-center gap-2 rounded-full border border-gold-400/50 bg-amber-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-accent-600">
        404
      </span>
      <h1 className="mt-4 text-3xl font-bold tracking-tight text-navy-950 sm:text-4xl">
        Page not found
      </h1>
      <p className="mt-3 max-w-md text-base leading-relaxed text-slate-600">
        The page you are looking for doesn’t exist or may have moved.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="inline-flex min-h-11 items-center rounded-lg bg-navy-950 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-200 motion-reduce:transition-none hover:bg-navy-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-900"
        >
          Back to Homepage
        </Link>
        <Link
          to="/contact"
          className="inline-flex min-h-11 items-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-navy-950 transition-colors duration-200 motion-reduce:transition-none hover:border-navy-800 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-900"
        >
          Contact Us
        </Link>
      </div>
    </section>
  );
}
