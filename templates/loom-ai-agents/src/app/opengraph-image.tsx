import { ImageResponse } from "next/og";
import { hero, site } from "@/config/site";

// Static by design; required when the opt-in demo build (DEMO_EXPORT=1) uses output: "export".
export const dynamic = "force-static";

export const alt = site.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Generated at build time from site.ts, so it follows the copy. Linen ground, flat colours.
export default function OpengraphImage() {
  const ink = "#1B1914";
  const accent = "#B5361C";
  const linen = "#F2EEE5";
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "80px 88px",
          background: linen,
          color: ink,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 28, maxWidth: 700 }}>
          <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: -1 }}>{site.name}</div>
          <div style={{ fontSize: 80, fontWeight: 700, letterSpacing: -3.5, lineHeight: 1 }}>{hero.title}</div>
        </div>
        <svg width="260" height="260" viewBox="0 0 32 32">
          <rect x="7" y="3" width="6" height="26" rx="1.5" fill={ink} />
          <rect x="3" y="13" width="26" height="6" rx="1.5" fill={accent} />
          <rect x="19" y="3" width="6" height="26" rx="1.5" fill={ink} />
          <rect x="17.5" y="13" width="1.5" height="6" fill={linen} />
          <rect x="25" y="13" width="1.5" height="6" fill={linen} />
        </svg>
      </div>
    ),
    size,
  );
}
