import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center px-4 py-24 text-center sm:px-6 lg:px-8">
      <p className="text-sm font-semibold uppercase tracking-[0.14em] text-accent-600">404</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-navy-950 sm:text-4xl">
        Page not found
      </h1>
      <p className="mt-3 text-base text-slate-600">
        The page you are looking for doesn’t exist or may have moved.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="rounded-md bg-navy-950 px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-800"
        >
          Back to Homepage
        </Link>
        <Link
          to="/contact"
          className="rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-navy-950 hover:bg-slate-50"
        >
          Contact Us
        </Link>
      </div>
    </section>
  );
}
