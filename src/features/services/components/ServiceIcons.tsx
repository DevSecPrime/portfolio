import type { ServiceOffering } from "../types";

type IconProps = { className?: string };

const iconClass = "size-full";

export function ServiceIcon({ id, className = "" }: { id: ServiceOffering["id"] } & IconProps) {
  const wrap = `inline-flex aspect-square w-12 shrink-0 text-accent neon-art sm:w-14 ${className}`;

  switch (id) {
    case "custom-saas":
      return (
        <span className={wrap} aria-hidden="true">
          <svg viewBox="0 0 48 48" className={iconClass} fill="none" stroke="currentColor">
            <path d="M8 34V18l16-8 16 8v16" strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M8 18h32M24 10v24" strokeWidth="2" strokeDasharray="3 4" />
            <rect x="18" y="26" width="12" height="12" strokeWidth="2" />
          </svg>
        </span>
      );
    case "backend":
      return (
        <span className={wrap} aria-hidden="true">
          <svg viewBox="0 0 48 48" className={iconClass} fill="none" stroke="currentColor">
            <ellipse cx="24" cy="14" rx="14" ry="6" strokeWidth="2.5" />
            <path d="M10 14v8c0 3.3 6.3 6 14 6s14-2.7 14-6v-8" strokeWidth="2.5" />
            <path d="M10 22v8c0 3.3 6.3 6 14 6s14-2.7 14-6v-8" strokeWidth="2.5" />
          </svg>
        </span>
      );
    case "ai":
      return (
        <span className={wrap} aria-hidden="true">
          <svg viewBox="0 0 48 48" className={iconClass} fill="none" stroke="currentColor">
            <circle cx="24" cy="24" r="8" strokeWidth="2.5" />
            <path
              d="M24 6v6M24 36v6M6 24h6M36 24h6M11 11l4 4M33 33l4 4M11 37l4-4M33 15l4-4"
              strokeWidth="2"
            />
          </svg>
        </span>
      );
    case "web-apps":
      return (
        <span className={wrap} aria-hidden="true">
          <svg viewBox="0 0 48 48" className={iconClass} fill="none" stroke="currentColor">
            <rect x="6" y="10" width="36" height="28" rx="2" strokeWidth="2.5" />
            <path d="M6 18h36" strokeWidth="2" />
            <circle cx="12" cy="14" r="1.5" fill="currentColor" stroke="none" />
            <path d="M14 28h14M14 32h20" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </span>
      );
    case "full-stack":
      return (
        <span className={wrap} aria-hidden="true">
          <svg viewBox="0 0 48 48" className={iconClass} fill="none" stroke="currentColor">
            <path d="M8 38L24 8l16 30" strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M14 28h20" strokeWidth="2" />
            <circle cx="24" cy="20" r="3" strokeWidth="2" />
          </svg>
        </span>
      );
    case "mobile":
      return (
        <span className={wrap} aria-hidden="true">
          <svg viewBox="0 0 48 48" className={iconClass} fill="none" stroke="currentColor">
            <rect x="14" y="6" width="20" height="36" rx="3" strokeWidth="2.5" />
            <path d="M20 38h8" strokeWidth="2" strokeLinecap="round" />
            <rect x="18" y="12" width="12" height="20" strokeWidth="2" />
          </svg>
        </span>
      );
    default:
      return null;
  }
}
