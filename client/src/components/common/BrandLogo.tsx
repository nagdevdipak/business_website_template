interface BrandLogoProps {
  className?: string;
}

export function BrandLogo({ className = 'h-9 w-9' }: BrandLogoProps) {
  return (
    <img
      src={`${import.meta.env.BASE_URL}logo.png`}
      alt="Organization logo"
      className={`shrink-0 rounded-lg object-contain ${className}`}
    />
  );
}
