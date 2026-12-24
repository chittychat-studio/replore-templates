import { ImageResponse } from "next/og";
import { hero, site } from "@/config/site";
import { MARK_ARCH, MARK_BAR, MARK_DOT } from "@/lib/mark";

// Static by design; required when the opt-in demo build (DEMO_EXPORT=1) uses output: "export".
export const dynamic = "force-static";

export const alt = site.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Generated at build time from site.ts, so it changes when the copy does. Dark palette, flat.
export default function OpengraphImage() {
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
          background: "#070E11",
          color: "#E4EFEA",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 28, maxWidth: 640 }}>
          <div style={{ fontSize: 34, fontWeight: 600, letterSpacing: -1 }}>{site.name}</div>
          <div style={{ fontSize: 84, fontWeight: 600, letterSpacing: -3.5, lineHeight: 1 }}>{hero.title}</div>
          <div style={{ fontSize: 28, color: "#98ABA4", lineHeight: 1.35 }}>{site.ogLine}</div>
        </div>
        <svg width="360" height="192" viewBox="0 40 120 64">
          <path d={MARK_ARCH} fill="#E4EFEA" />
          <path d={MARK_BAR} fill="#E4EFEA" />
          <path d={MARK_DOT} fill="#45E39D" />
        </svg>
      </div>
    ),
    size,
  );
}
