/*
  Glyphs for the few essential controls where a word will not fit: the menu button, the theme
  switch and the FAQ disclosure. Nothing else on the site uses an icon; everything else is said
  in type or shown as product UI. 24 x 24, 1.75 stroke, round caps, currentColor. Decorative
  (aria-hidden): the button or summary around each one carries its own label.
*/
import type { SVGProps } from "react";

type Props = SVGProps<SVGSVGElement> & { size?: number };

function Svg({ size = 20, children, ...rest }: Props) {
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

/** FAQ disclosure: the vertical bar folds away when the answer is open (globals.css). */
export const PlusMinus = (p: Props) => (
  <Svg {...p}>
    <path d="M5 12h14" />
    <path className="disclosure-icon-v" d="M12 5v14" />
  </Svg>
);
export const Sun = (p: Props) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2.75v2M12 19.25v2M2.75 12h2M19.25 12h2M5.5 5.5l1.4 1.4M17.1 17.1l1.4 1.4M5.5 18.5l1.4-1.4M17.1 6.9l1.4-1.4" />
  </Svg>
);
export const Moon = (p: Props) => (
  <Svg {...p}>
    <path d="M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10z" />
  </Svg>
);
export const Menu = (p: Props) => (
  <Svg {...p}>
    <path d="M4 8h16M4 16h16" />
  </Svg>
);
export const Close = (p: Props) => (
  <Svg {...p}>
    <path d="M6 6l12 12M18 6L6 18" />
  </Svg>
);
