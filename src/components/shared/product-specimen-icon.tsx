import type { ProductCategory } from "@/types/domain";
import { cn } from "@/lib/utils";

export function ProductSpecimenIcon({
  category,
  className,
}: {
  category: ProductCategory;
  className?: string;
}) {
  const baseClass = cn("size-7 text-primary", className);

  switch (category) {
    case "cleanser":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={baseClass} aria-hidden="true">
          <path
            d="M11 6h10l-1.2 15.5a2 2 0 0 1-2 1.8h-3.6a2 2 0 0 1-2-1.8L11 6Z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <rect x="12.5" y="23.5" width="7" height="3.5" rx="1" stroke="currentColor" strokeWidth="1.75" />
          <path d="M13 12h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "toner":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={baseClass} aria-hidden="true">
          <rect x="13" y="4" width="6" height="4" rx="1" stroke="currentColor" strokeWidth="1.75" />
          <path
            d="M12 8h8l1.5 3.5V25a2 2 0 0 1-2 2h-7a2 2 0 0 1-2-2V11.5L12 8Z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path d="M11 16h10" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 2" />
        </svg>
      );
    case "serum":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={baseClass} aria-hidden="true">
          <path
            d="M14 4.5a2 2 0 1 1 4 0v2.5h-4V4.5Z"
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <rect x="12" y="7" width="8" height="3" rx="1" stroke="currentColor" strokeWidth="1.75" />
          <rect x="10" y="12" width="12" height="15" rx="3" stroke="currentColor" strokeWidth="1.75" />
          <path d="M16 16v6m-2.5-3h5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "treatment":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={baseClass} aria-hidden="true">
          <path d="M13 5h6v3h-6V5Z" stroke="currentColor" strokeWidth="1.75" />
          <path d="M19 6h3" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
          <rect x="10.5" y="10" width="11" height="17" rx="2.5" stroke="currentColor" strokeWidth="1.75" />
          <circle cx="16" cy="18.5" r="2.8" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    case "moisturizer":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={baseClass} aria-hidden="true">
          <rect x="8" y="8" width="16" height="4" rx="1.5" stroke="currentColor" strokeWidth="1.75" />
          <path
            d="M7 12h18v10a4 4 0 0 1-4 4H11a4 4 0 0 1-4-4V12Z"
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <path d="M11.5 18h9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "sunscreen":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={baseClass} aria-hidden="true">
          <rect x="12" y="5" width="8" height="3.5" rx="1" stroke="currentColor" strokeWidth="1.75" />
          <rect x="9" y="9.5" width="14" height="17.5" rx="3.5" stroke="currentColor" strokeWidth="1.75" />
          <circle cx="16" cy="18" r="3" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M16 12.5v1m0 9v1m-5.5-5.5h1m9 0h1"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}
