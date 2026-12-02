import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

// Favicon: monograma "AP" no mesmo estilo do logo do menu
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#111110",
          color: "#fafaf9",
          borderRadius: 7,
          fontSize: 15,
          fontWeight: 700,
          letterSpacing: -0.5,
        }}
      >
        AP
      </div>
    ),
    size
  );
}
