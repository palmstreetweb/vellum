import { ImageResponse } from "next/og";
import { business } from "@/lib/business";

export const alt = `${business.name} — independent press`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const { accent, bg, ink, inkMuted } = business.brand;

  return new ImageResponse(
    (
      <div
        style={{
          background: bg,
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          padding: "80px",
          color: ink,
          fontFamily: "serif",
          position: "relative",
        }}
      >
        {/* Top rule */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 14,
            background: accent,
          }}
        />

        {/* Top row: catalog mark + corner accent */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 18,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: inkMuted,
            fontFamily: "monospace",
            marginTop: 16,
          }}
        >
          <span>Cat. No. 042 / MMXXVI</span>
          <span style={{ color: accent }}>{business.name.toUpperCase()} · NY</span>
        </div>

        {/* Big italic wordmark */}
        <div
          style={{
            display: "flex",
            fontStyle: "italic",
            fontWeight: 500,
            fontSize: 260,
            lineHeight: 0.9,
            color: ink,
            letterSpacing: "-0.03em",
            marginTop: 40,
          }}
        >
          {business.name.toLowerCase()}
        </div>

        {/* Tagline */}
        <div
          style={{
            display: "flex",
            fontSize: 30,
            lineHeight: 1.4,
            color: ink,
            maxWidth: 1000,
            marginTop: 40,
            fontWeight: 400,
          }}
        >
          {business.tagline}
        </div>

        {/* Bottom row */}
        <div
          style={{
            position: "absolute",
            bottom: 64,
            left: 80,
            right: 80,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            fontSize: 20,
            color: inkMuted,
            fontFamily: "monospace",
            letterSpacing: "0.16em",
            textTransform: "uppercase",
          }}
        >
          <span>An independent press · 142 Hudson St</span>
          <span style={{ color: accent }}>{new URL(business.url).hostname}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
