/*
  icons.tsx: one drawn icon set, 24px grid, 1.75 stroke, round ends, currentColor.
  Decorative by default (aria-hidden); give the control around it an accessible name.
*/
import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function Svg({ size = 24, children, ...rest }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {children}
    </svg>
  );
}

export const Check = (p: IconProps) => (
  <Svg {...p}>
    <path d="M5 12.5l4.2 4.2L19 7" />
  </Svg>
);
export const Minus = (p: IconProps) => (
  <Svg {...p}>
    <path d="M6 12h12" />
  </Svg>
);
export const ChevronRight = (p: IconProps) => (
  <Svg {...p}>
    <path d="M9 5l7 7-7 7" />
  </Svg>
);
export const ChevronLeft = (p: IconProps) => (
  <Svg {...p}>
    <path d="M15 5l-7 7 7 7" />
  </Svg>
);
export const ChevronDown = (p: IconProps) => (
  <Svg {...p}>
    <path d="M5 9l7 7 7-7" />
  </Svg>
);
export const SunIcon = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4L6 18M18 6l1.4-1.4" />
  </Svg>
);
export const MoonIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
  </Svg>
);
export const MenuIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M4 8h16M4 16h16" />
  </Svg>
);
export const CloseIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M6 6l12 12M18 6L6 18" />
  </Svg>
);
export const SearchIcon = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="11" cy="11" r="6.5" />
    <path d="M16 16l4.5 4.5" />
  </Svg>
);
export const MailIcon = (p: IconProps) => (
  <Svg {...p}>
    <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
    <path d="M4 7.5l8 5.5 8-5.5" />
  </Svg>
);
export const ClockIcon = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 2" />
  </Svg>
);
export const LockIcon = (p: IconProps) => (
  <Svg {...p}>
    <rect x="5" y="10.5" width="14" height="10" rx="2.5" />
    <path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" />
  </Svg>
);
export const EyeIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" />
    <circle cx="12" cy="12" r="3" />
  </Svg>
);
export const ExportIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M12 3.5v11M7.5 8L12 3.5 16.5 8" />
    <path d="M5 13.5v4A2.5 2.5 0 0 0 7.5 20h9a2.5 2.5 0 0 0 2.5-2.5v-4" />
  </Svg>
);

/* Star, filled or empty, for ratings. */
export function Star({ filled = true, size = 16, ...rest }: IconProps & { filled?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...rest}>
      <path
        d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8z"
        fill={filled ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinejoin="round"
      />
    </svg>
  );
}

/*
  The Sundial mark: a dial plate with the gnomon cut out of it, so it takes the colour of
  whatever it sits on. One path, even-odd fill, no ids.
*/
export function SundialMark({ size = 28, ...rest }: SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" focusable="false" {...rest}>
      <path
        fillRule="evenodd"
        fill="currentColor"
        d="M2 16a14 14 0 1 0 28 0a14 14 0 1 0 -28 0Z M16 16V5.2L23.6 16Z M15 17.6h2v6.9h-2Z"
      />
    </svg>
  );
}

/* Tab bar and status bar glyphs, drawn for the app screens. */
export const TabWeek = (p: IconProps) => (
  <Svg {...p}>
    <rect x="3.5" y="5" width="17" height="15" rx="3" />
    <path d="M3.5 10h17M8 3v4M16 3v4" />
    <path d="M8 14.5h3" />
  </Svg>
);
export const TabJars = (p: IconProps) => (
  <Svg {...p}>
    <path d="M8 3.5h8M9 3.5v2.2c0 .7-.4 1.3-1 1.7A4.5 4.5 0 0 0 5.5 11.4V17a3.5 3.5 0 0 0 3.5 3.5h6a3.5 3.5 0 0 0 3.5-3.5v-5.6a4.5 4.5 0 0 0-2.5-4c-.6-.4-1-1-1-1.7V3.5" />
    <path d="M5.5 13h13" />
  </Svg>
);
export const TabLookBack = (p: IconProps) => (
  <Svg {...p}>
    <path d="M5 20V12M10 20V6M15 20v-9M20 20V9" />
  </Svg>
);
export const TabSettings = (p: IconProps) => (
  <Svg {...p}>
    <path d="M4 7h9M17 7h3M4 17h3M11 17h9" />
    <circle cx="15" cy="7" r="2" />
    <circle cx="9" cy="17" r="2" />
  </Svg>
);

export function Signal(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 18 12" aria-hidden="true" focusable="false" {...props}>
      <rect x="0" y="8" width="3" height="4" rx="1" fill="currentColor" />
      <rect x="5" y="5.5" width="3" height="6.5" rx="1" fill="currentColor" />
      <rect x="10" y="3" width="3" height="9" rx="1" fill="currentColor" />
      <rect x="15" y="0" width="3" height="12" rx="1" fill="currentColor" />
    </svg>
  );
}
export function Wifi(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 16 12" aria-hidden="true" focusable="false" {...props}>
      <path d="M8 11.5l2.3-2.6a3.4 3.4 0 0 0-4.6 0z" fill="currentColor" />
      <path d="M3.9 7.1a5.9 5.9 0 0 1 8.2 0" stroke="currentColor" strokeWidth="1.7" fill="none" strokeLinecap="round" />
      <path d="M1.2 4.2a9.8 9.8 0 0 1 13.6 0" stroke="currentColor" strokeWidth="1.7" fill="none" strokeLinecap="round" />
    </svg>
  );
}
export function Battery(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 27 13" aria-hidden="true" focusable="false" {...props}>
      <rect x="0.75" y="0.75" width="22.5" height="11.5" rx="3.5" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.2" fill="none" />
      <rect x="2.5" y="2.5" width="16" height="8" rx="2" fill="currentColor" />
      <path d="M24.8 4.6v3.8c.8-.3 1.4-1 1.4-1.9s-.6-1.6-1.4-1.9z" fill="currentColor" fillOpacity="0.45" />
    </svg>
  );
}
