import type { SVGProps } from "react";

export type TabIconName = "euro" | "list" | "bulb" | "users" | "gallery";

type IconProps = SVGProps<SVGSVGElement> & { className?: string };

function Base({ children, className, ...rest }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...rest}
    >
      {children}
    </svg>
  );
}

function EuroIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M18 7.5A6 6 0 0 0 8 12a6 6 0 0 0 10 4.5" />
      <path d="M5 10h9" />
      <path d="M5 14h9" />
    </Base>
  );
}

function ListIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M9 6h11" />
      <path d="M9 12h11" />
      <path d="M9 18h11" />
      <path d="M4.5 5.5v2" />
      <path d="M3.5 6.5h2" />
      <path d="M3.5 12h2.5M4.5 10.5c.6 0 1 .4 1 1 0 .9-2 .9-2 2 0 .3.2.5.5.5h1.5" />
      <path d="M3.5 16.5h1.5A1 1 0 0 1 5 19H3.5" />
    </Base>
  );
}

function BulbIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M9 18h6" />
      <path d="M10 21h4" />
      <path d="M12 3a6 6 0 0 0-4 10.5c.8.8 1.5 1.7 1.5 2.5v.5h5v-.5c0-.8.7-1.7 1.5-2.5A6 6 0 0 0 12 3Z" />
    </Base>
  );
}

function UsersIcon(props: IconProps) {
  return (
    <Base {...props}>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3 20c0-3 2.7-5 6-5s6 2 6 5" />
      <path d="M16 11a3 3 0 0 0 0-6" />
      <path d="M17 20c0-2.5 1.5-4 4-4" />
    </Base>
  );
}

function GalleryIcon(props: IconProps) {
  return (
    <Base {...props}>
      <rect x="3" y="4" width="18" height="16" rx="2.5" />
      <circle cx="9" cy="10" r="1.5" />
      <path d="m4 18 5-5 4 4 3-3 4 4" />
    </Base>
  );
}

export const TAB_ICONS: Record<TabIconName, (p: IconProps) => React.ReactElement> = {
  euro: EuroIcon,
  list: ListIcon,
  bulb: BulbIcon,
  users: UsersIcon,
  gallery: GalleryIcon,
};
