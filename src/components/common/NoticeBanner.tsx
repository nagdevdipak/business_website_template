interface NoticeBannerProps {
  title?: string;
  children: React.ReactNode;
  variant?: 'info' | 'warning';
}

export function NoticeBanner({ title, children, variant = 'info' }: NoticeBannerProps) {
  const isWarning = variant === 'warning';
  const styles = isWarning
    ? 'border-amber-200 border-l-4 border-l-amber-500 bg-amber-50/80 text-amber-950'
    : 'border-slate-200 border-l-4 border-l-navy-800 bg-white text-slate-700 shadow-2xs';

  return (
    <aside className={`flex items-start gap-3 rounded-lg border px-4 py-3 text-sm leading-relaxed ${styles}`}>
      <svg
        className={`mt-0.5 h-4 w-4 shrink-0 ${isWarning ? 'text-amber-600' : 'text-navy-800'}`}
        viewBox="0 0 20 20"
        fill="currentColor"
        aria-hidden="true"
      >
        {isWarning ? (
          <path
            fillRule="evenodd"
            d="M8.485 2.495c.673-1.167 2.357-1.167 3.03 0l6.28 10.875c.673 1.167-.17 2.625-1.516 2.625H3.72c-1.347 0-2.189-1.458-1.515-2.625L8.485 2.495ZM10 5a.75.75 0 0 1 .75.75v3.5a.75.75 0 0 1-1.5 0v-3.5A.75.75 0 0 1 10 5Zm0 9a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"
            clipRule="evenodd"
          />
        ) : (
          <path
            fillRule="evenodd"
            d="M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-7-4a1 1 0 1 1-2 0 1 1 0 0 1 2 0ZM9 9a.75.75 0 0 0 0 1.5h.253a.25.25 0 0 1 .244.304l-.459 2.066A1.75 1.75 0 0 0 10.747 15H11a.75.75 0 0 0 0-1.5h-.253a.25.25 0 0 1-.244-.304l.459-2.066A1.75 1.75 0 0 0 9.253 9H9Z"
            clipRule="evenodd"
          />
        )}
      </svg>
      <div>
        {title && <strong className="mr-1.5 font-semibold">{title}</strong>}
        <span>{children}</span>
      </div>
    </aside>
  );
}
