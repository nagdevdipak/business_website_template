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
      className={`flex items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-100 p-6 text-center text-xs font-medium uppercase tracking-wider text-slate-500 ${ASPECT_CLASSES[aspect]} ${className}`}
    >
      <div className="flex flex-col items-center gap-2">
        <svg
          className="h-7 w-7 text-slate-400"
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
        <span>{label}</span>
      </div>
    </div>
  );
}
