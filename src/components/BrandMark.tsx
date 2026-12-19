import { BadgeCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function BrandLogoMark({ size = 'md' }: { size?: 'md' | 'lg' }) {
  const boxClass = size === 'lg' ? 'w-12 h-12' : 'w-10 h-10';
  const svgSize = size === 'lg' ? 28 : 24;
  return (
    <span
      className={`inline-flex items-center justify-center ${boxClass} rounded-md bg-primary text-on-primary shrink-0`}
      aria-hidden="true"
    >
      <svg
        width={svgSize}
        height={svgSize}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M5.5 4.5V13C5.5 16.5899 8.41015 19.5 12 19.5C15.5899 19.5 18.5 16.5899 18.5 13V4.5"
          stroke="currentColor"
          strokeWidth="2.75"
          strokeLinecap="round"
        />
        <circle cx="18.5" cy="5.5" r="2.25" fill="#D97706" />
      </svg>
    </span>
  );
}

export function VerifiedBadge({ label = 'Verified Campus' }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-primary-container text-on-primary-container whitespace-nowrap shrink-0">
      <BadgeCheck className="w-3 h-3 shrink-0" aria-hidden="true" />
      <span className="font-label text-label-sm">{label}</span>
    </span>
  );
}

export function TopBrandLink() {
  const { navigate } = useApp();
  return (
    <button
      type="button"
      onClick={() => navigate('marketplace')}
      className="flex items-center gap-gutter-sm text-on-surface cursor-pointer bg-transparent border-0 p-0 text-left shrink-0"
    >
      <BrandLogoMark />
      <div className="flex items-center gap-gutter-xs">
        <span className="font-headline text-headline-md text-on-surface whitespace-nowrap">
          Uni Konet
        </span>
        <span className="hidden sm:inline-flex">
          <VerifiedBadge />
        </span>
      </div>
    </button>
  );
}
