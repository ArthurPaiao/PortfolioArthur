import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// Ícone da tela inicial do iOS: monograma "AP" com o ponto verde do site
export default function AppleIcon() {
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
          fontSize: 80,
          fontWeight: 700,
          letterSpacing: -3,
        }}
      >
        AP
        <div style={{ display: "flex", width: 16, height: 16, borderRadius: 8, background: "#818cf8", marginLeft: 6, marginTop: 40 }} />
      </div>
    ),
    size
  );
}
