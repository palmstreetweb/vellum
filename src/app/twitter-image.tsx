import { ImageResponse } from "next/og";
import { business } from "@/lib/business";

export const alt = `${business.name} — independent press`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const { accent, bg, ink, inkMuted, onAccent } = business.brand;

  return new ImageResponse(
    (
      <div
        style={{
          background: bg,
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "row",
          fontFamily: "serif",
        }}
      >
        {/* Left ink panel with giant italic V */}
        <div
          style={{
            width: "42%",
            background: accent,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: onAccent,
            fontSize: 380,
            fontStyle: "italic",
            fontWeight: 500,
            letterSpacing: "-0.05em",
            lineHeight: 1,
          }}
        >
          V
        </div>
        {/* Right pane: wordmark + tagline */}
        <div
          style={{
            width: "58%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "60px 64px",
            color: ink,
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 20,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: accent,
              fontFamily: "monospace",
              marginBottom: 24,
            }}
          >
            An independent press · MMXIX
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 84,
              fontStyle: "italic",
              fontWeight: 500,
              lineHeight: 0.95,
              color: ink,
              marginBottom: 32,
              letterSpacing: "-0.03em",
            }}
          >
            {business.name.toLowerCase()}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 26,
              color: ink,
              lineHeight: 1.4,
              fontWeight: 400,
              maxWidth: 580,
            }}
          >
            Books worth their margins.
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 18,
              color: inkMuted,
              fontFamily: "monospace",
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              marginTop: 48,
            }}
          >
            {new URL(business.url).hostname}
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
