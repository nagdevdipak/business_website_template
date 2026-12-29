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
      <section className="bg-navy-950 py-12 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={
              activeCategory.slug === 'all'
                ? [{ label: 'Media & Gallery' }]
                : [{ label: 'Media & Gallery', to: '/gallery' }, { label: activeCategory.label }]
            }
          />
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-amber-400">
            Media & Gallery
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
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
                className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
                  isSelected
                    ? 'border-navy-950 bg-navy-950 text-white'
                    : 'border-slate-300 bg-white text-slate-700 hover:border-navy-800'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((slot) => (
            <figure key={slot} className="rounded-xl border border-slate-200 bg-white p-4">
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
