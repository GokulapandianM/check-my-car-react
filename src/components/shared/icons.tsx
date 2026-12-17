import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const strokeProps = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

export function ListIcon(props: IconProps) {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" {...strokeProps} {...props}>
      <path d="M9 11l3 3L22 4" />
      <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
    </svg>
  );
}

export function ClockIcon(props: IconProps) {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" {...strokeProps} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

export function BadgeIcon(props: IconProps) {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" {...strokeProps} {...props}>
      <path d="M12 2l2.4 4.9 5.4.8-3.9 3.8.9 5.4L12 18.3 7.2 20.7l.9-5.4-3.9-3.8 5.4-.8z" />
    </svg>
  );
}

export function FileIcon(props: IconProps) {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" {...strokeProps} {...props}>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6" />
      <path d="M9 15h6M9 18h4" />
    </svg>
  );
}

export function CalendarIcon(props: IconProps) {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#fff"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </svg>
  );
}

export function CarIcon(props: IconProps) {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#fff"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M5 17H3v-5l2-5h14l2 5v5h-2" />
      <circle cx="7.5" cy="17" r="2" />
      <circle cx="16.5" cy="17" r="2" />
    </svg>
  );
}

export function ReportIcon(props: IconProps) {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#fff"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6" />
      <path d="M9 13l2 2 4-4" />
    </svg>
  );
}

export function SearchIcon(props: IconProps) {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" {...strokeProps} {...props}>
      <circle cx="11" cy="11" r="7" />
      <path d="M21 21l-4.3-4.3" />
    </svg>
  );
}

export function ObdIcon(props: IconProps) {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" {...strokeProps} {...props}>
      <path d="M3 12h4l2 5 4-12 2 7h6" />
    </svg>
  );
}

export function FleetIcon(props: IconProps) {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" {...strokeProps} {...props}>
      <rect x="1" y="6" width="15" height="10" rx="1" />
      <path d="M16 9h3l3 3v4h-6" />
      <circle cx="5.5" cy="18" r="1.5" />
      <circle cx="18.5" cy="18" r="1.5" />
    </svg>
  );
}

export function InstagramIcon(props: IconProps) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" {...strokeProps} {...props}>
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
