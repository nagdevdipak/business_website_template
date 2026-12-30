interface PlaceholderImageProps {
  label?: string;
  aspect?: 'video' | 'square' | 'wide' | 'portrait';
  className?: string;
}

const ASPECT_CLASSES: Record<NonNullable<PlaceholderImageProps['aspect']>, string> = {
  video: 'aspect-video',
  square: 'aspect-square',
  wide: 'aspect-[16/7]',
  portrait: 'aspect-[3/4]',
};

export function PlaceholderImage({
  label = 'Replace with approved image',
  aspect = 'video',
  className = '',
}: PlaceholderImageProps) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`relative flex items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-slate-100/90 p-6 text-center text-xs font-medium uppercase tracking-wider text-slate-500 ${ASPECT_CLASSES[aspect]} ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 rounded-lg border border-dashed border-current/25"
      />
      <div className="relative flex flex-col items-center gap-2.5">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-current/5">
          <svg
            className="h-5 w-5 opacity-75"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <rect x="3" y="4" width="18" height="16" rx="2" />
            <circle cx="9" cy="10" r="1.5" />
            <path d="m21 15-4.5-4.5L7 20" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <span className="max-w-[26ch] leading-relaxed">{label}</span>
      </div>
    </div>
  );
}
