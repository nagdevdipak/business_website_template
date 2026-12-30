import { Link, useParams } from 'react-router-dom';
import { NoticeBanner } from '../components/common/NoticeBanner';
import { PlaceholderImage } from '../components/common/PlaceholderImage';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { GALLERY_CATEGORIES } from '../data/sitemap';

export function GalleryPage() {
  const { category } = useParams();
  const activeSlug = category || 'all';
  const activeCategory =
    GALLERY_CATEGORIES.find((item) => item.slug === activeSlug) ?? GALLERY_CATEGORIES[0];

  return (
    <div>
      <section className="bg-executive-band border-b border-navy-800/80 py-12 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={
              activeCategory.slug === 'all'
                ? [{ label: 'Media & Gallery' }]
                : [{ label: 'Media & Gallery', to: '/gallery' }, { label: activeCategory.label }]
            }
          />
          <div className="mt-6 inline-flex items-center gap-2.5">
            <span aria-hidden="true" className="h-0.5 w-6 rounded-full bg-gold-400" />
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-300">
              Media & Gallery
            </p>
          </div>
          <h1 className="mt-2.5 text-3xl font-bold tracking-tight sm:text-4xl">
            {activeCategory.slug === 'all' ? 'Media & Gallery' : activeCategory.label}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300">
            Categorized archive for Events, Awards, Business Events, Team, Media Coverage, and
            Photos / Videos.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-8 px-4 py-12 sm:px-6 lg:px-8">
        <NoticeBanner title="Rights & uploads:">
          Managed media uploads with validation, alt text, and consent confirmation will be
          connected in Phase 5. Placeholder tiles are shown below.
        </NoticeBanner>

        <nav aria-label="Gallery categories" className="flex flex-wrap gap-2">
          {GALLERY_CATEGORIES.map((item) => {
            const to = item.slug === 'all' ? '/gallery' : `/gallery/${item.slug}`;
            const isSelected = activeCategory.slug === item.slug;
            return (
              <Link
                key={item.slug}
                to={to}
                aria-current={isSelected ? 'page' : undefined}
                className={`inline-flex min-h-10 items-center rounded-full border px-4 py-1.5 text-sm font-medium transition-colors duration-150 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-900 ${
                  isSelected
                    ? 'border-navy-950 bg-navy-950 text-white shadow-xs'
                    : 'border-slate-300 bg-white text-slate-700 hover:border-navy-800 hover:text-navy-950'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((slot) => (
            <figure
              key={slot}
              className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs transition-shadow duration-200 hover:shadow-sm"
            >
              <PlaceholderImage
                label={`${activeCategory.label} item ${slot} — Replace with approved media`}
              />
              <figcaption className="mt-3 text-sm font-medium text-slate-700">
                [Caption placeholder — {activeCategory.label}]
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
}
