import { BRAND } from '../data/brand';

interface BrandLogoProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ tone = 'light', compact = false }: BrandLogoProps) {
  const isLightText = tone === 'light';

  if (BRAND.logoUrl) {
    return (
      <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
        <span
          className={`inline-flex items-center justify-center rounded-xl overflow-hidden shrink-0 ${
            compact ? 'w-9 h-9' : 'w-11 h-11'
          } ${isLightText ? 'ring-1 ring-white/15' : 'ring-1 ring-[var(--brand-border)]'}`}
          style={{ backgroundColor: '#4a5847' }}
        >
          <img
            src={BRAND.logoUrl}
            alt={BRAND.persianName}
            className="w-full h-full object-contain"
            referrerPolicy="no-referrer"
          />
        </span>
        {!compact ? (
          <span className="flex flex-col leading-none text-right">
            <span
              className={`font-extrabold tracking-tight text-lg ${
                isLightText ? 'text-white' : 'text-[var(--brand-text)]'
              }`}
            >
              {BRAND.persianName}
            </span>
            <span
              dir="ltr"
              className={`text-[10px] font-semibold tracking-[0.14em] mt-1 ${
                isLightText ? 'text-[#d9dfd5]' : 'text-[var(--brand-muted)]'
              }`}
            >
              {BRAND.latinName}
            </span>
          </span>
        ) : (
          <span
            className={`font-extrabold tracking-tight text-base whitespace-nowrap ${
              isLightText ? 'text-white' : 'text-[var(--brand-text)]'
            }`}
          >
            {BRAND.persianName}
          </span>
        )}
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
      <span
        className={`font-extrabold tracking-tight ${compact ? 'text-base' : 'text-lg'} ${
          isLightText ? 'text-white' : 'text-[var(--brand-text)]'
        }`}
      >
        {BRAND.persianName}
      </span>
    </span>
  );
}
