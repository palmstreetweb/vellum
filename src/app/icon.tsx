import { ImageResponse } from "next/og";
import { business } from "@/lib/business";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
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
          fontSize: 26,
          lineHeight: 1,
        }}
      >
        V
      </div>
    ),
    { ...size }
  );
}
