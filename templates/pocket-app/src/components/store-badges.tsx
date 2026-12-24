/*
  StoreBadges: the two download links, drawn as badges. They are real links with accessible
  names. The artwork is a neutral stand-in: before launch, swap in the official badges from
  Apple's and Google's marketing guidelines (see IMAGES.md); the link markup stays the same.
*/
import { site } from "@/config/site";

function PhoneDownGlyph() {
  return (
    <svg className="badge__glyph" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <rect x="6" y="2.5" width="12" height="19" rx="3" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M12 7.5v7M9 11.8l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PlayGlyph() {
  return (
    <svg className="badge__glyph" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M7 4.2v15.6a.8.8 0 0 0 1.2.7l12.3-7.8a.8.8 0 0 0 0-1.4L8.2 3.5A.8.8 0 0 0 7 4.2z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}

export function StoreBadges({ className }: { className?: string }) {
  const { appStore, googlePlay } = site.stores;
  return (
    <ul className={`badges ${className ?? ""}`} role="list">
      <li>
        <a className="badge" href={appStore.href} aria-label={appStore.label} rel="noopener">
          <PhoneDownGlyph />
          <span className="badge__text" aria-hidden="true">
            <span className="badge__top">{appStore.top}</span>
            <span className="badge__name">{appStore.name}</span>
          </span>
        </a>
      </li>
      <li>
        <a className="badge" href={googlePlay.href} aria-label={googlePlay.label} rel="noopener">
          <PlayGlyph />
          <span className="badge__text" aria-hidden="true">
            <span className="badge__top">{googlePlay.top}</span>
            <span className="badge__name">{googlePlay.name}</span>
          </span>
        </a>
      </li>
    </ul>
  );
}
