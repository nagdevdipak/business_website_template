interface NoticeBannerProps {
  title?: string;
  children: React.ReactNode;
  variant?: 'info' | 'warning';
}

export function NoticeBanner({ title, children, variant = 'info' }: NoticeBannerProps) {
  const styles =
    variant === 'warning'
      ? 'border-amber-200 bg-amber-50 text-amber-950'
      : 'border-slate-200 bg-slate-100 text-slate-700';

  return (
    <aside className={`rounded-lg border px-4 py-3 text-sm leading-relaxed ${styles}`}>
      {title && <strong className="mr-1.5 font-semibold">{title}</strong>}
      <span>{children}</span>
    </aside>
  );
}
