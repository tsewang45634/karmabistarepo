import type { SVGProps } from "react";

/*
 * A small set of inline icons, so no icon library is needed yet.
 * Decorative by default (aria-hidden); pass a <title> child or aria-label to make one meaningful.
 */

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  focusable: false,
} as const;

export function MenuIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function MailIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3.5 6.5l8.5 6 8.5-6" />
    </svg>
  );
}

export function PhoneIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M5 4h3.5l1.5 4.5-2 1.5a11 11 0 0 0 6 6l1.5-2L20 15.5V19a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z" />
    </svg>
  );
}

export function MapPinIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  );
}

/** Brand mark: two peaks. */
export function PeaksMark(props: IconProps) {
  return (
    <svg {...base} viewBox="0 0 32 24" width={32} {...props}>
      <path d="M1.5 21.5L11 6l5 8" />
      <path d="M9 21.5L19.5 3.5l11 18" />
      <path d="M16.2 9.5l3.3 2.2 2.6-2" />
      <path d="M1.5 21.5h29" />
    </svg>
  );
}

export function ChevronDownIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

export function UsersIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="9" cy="8" r="3.25" />
      <path d="M3 19.5c.6-3.2 3-5 6-5s5.4 1.8 6 5" />
      <path d="M15.5 4.9a3.25 3.25 0 0 1 0 6.2M17.5 14.8c1.8.6 3.1 2.2 3.5 4.7" />
    </svg>
  );
}

export function HomeValleyIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M2.5 19.5L9 9l3.5 5.5L15 11l6.5 8.5z" />
      <path d="M9 9l1.7 2.7" />
    </svg>
  );
}

export function SatelliteIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="9" y="9" width="6" height="6" rx="1" transform="rotate(45 12 12)" />
      <path d="M5.5 5.5l3 3M15.5 15.5l3 3M3 8l5-5M16 21l5-5" />
    </svg>
  );
}

export function CalendarIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="3.5" y="5" width="17" height="15" rx="2" />
      <path d="M3.5 9.5h17M8 3v4M16 3v4" />
    </svg>
  );
}

export function MountainIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M2.5 19L9.5 7l4 6.5L16 10l5.5 9z" />
    </svg>
  );
}

export function LanguageIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 5h9M8.5 3v2M6 5c.5 3.5 2.6 6.4 6 8M11 5c-.6 3.8-3 7-7 9" />
      <path d="M12.5 21l4-9 4 9M14 18h5" />
    </svg>
  );
}

export function WhatsAppIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 20l1.3-3.9A8 8 0 1 1 8 18.8z" />
      <path d="M9.2 8.6c.2-.4.6-.4.9-.2l.9 1.6c.1.3 0 .5-.2.7l-.5.5a5.5 5.5 0 0 0 2.5 2.5l.5-.5c.2-.2.5-.3.7-.2l1.6.9c.3.2.3.6.1.9-.7 1.1-2 1.4-3.2.8a8.7 8.7 0 0 1-3.9-3.9c-.6-1.2-.3-2.5.6-3.1z" />
    </svg>
  );
}

export function ClockIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </svg>
  );
}

export function BedIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M3 18.5V6M3 14h18v4.5M21 14v-2.5a3 3 0 0 0-3-3h-7V14" />
      <circle cx="7" cy="10.5" r="1.75" />
    </svg>
  );
}

export function ChevronRightIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M9 6l6 6-6 6" />
    </svg>
  );
}

export function ChevronLeftIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M15 6l-6 6 6 6" />
    </svg>
  );
}
