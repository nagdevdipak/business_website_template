interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  tone?: 'light' | 'dark';
  align?: 'left' | 'center';
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  tone = 'light',
  align = 'left',
}: SectionHeadingProps) {
  const isDark = tone === 'dark';
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div className={`max-w-3xl ${alignClass}`}>
      {eyebrow && (
        <div
          className={`inline-flex items-center gap-2.5 ${
            align === 'center' ? 'justify-center' : ''
          }`}
        >
          <span
            aria-hidden="true"
            className={`h-0.5 w-6 rounded-full ${isDark ? 'bg-gold-400' : 'bg-accent-600'}`}
          />
          <p
            className={`text-xs font-semibold uppercase tracking-[0.16em] ${
              isDark ? 'text-gold-300' : 'text-accent-600'
            }`}
          >
            {eyebrow}
          </p>
        </div>
      )}
      <h2
        className={`mt-2.5 text-2xl font-bold tracking-tight sm:text-3xl ${
          isDark ? 'text-white' : 'text-navy-950'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-3 text-base leading-relaxed ${
            isDark ? 'text-slate-300' : 'text-slate-600'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
