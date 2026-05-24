import { ImageResponse } from "next/og";
import { business } from "@/lib/business";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  const { accent, onAccent } = business.brand;

  return new ImageResponse(
    (
      <div
        style={{
          background: accent,
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: onAccent,
          fontFamily: "serif",
          fontStyle: "italic",
          fontWeight: 500,
          fontSize: 130,
          lineHeight: 1,
          letterSpacing: "-0.04em",
        }}
      >
        V
      </div>
    ),
    { ...size }
  );
}
