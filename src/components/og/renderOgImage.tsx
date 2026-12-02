import { ImageResponse } from "next/og";
import { getProfile } from "@/data/profile";
import type { Locale } from "@/i18n/locales";

// Imagem de compartilhamento (Open Graph) usada pelas rotas opengraph-image de cada idioma

export const ogSize = { width: 1200, height: 630 };

export function ogAlt(locale: Locale) {
  const profile = getProfile(locale);
  return `${profile.name} — ${profile.role}`;
}

const stack = ["Python", "LLMs", "Java", "Spring Boot", "React", "TypeScript"];

export function renderOgImage(locale: Locale) {
  const profile = getProfile(locale);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#0b0b0a",
          backgroundImage:
            "linear-gradient(to right, #1d1d1b 1px, transparent 1px), linear-gradient(to bottom, #1d1d1b 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          color: "#f4f4f2",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 52,
              height: 52,
              borderRadius: 10,
              background: "#f4f4f2",
              color: "#0b0b0a",
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            AP
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 24, color: "#b3b3ad" }}>
            <div style={{ display: "flex", width: 12, height: 12, borderRadius: 6, background: "#34d399" }} />
            {profile.currentPosition}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 76, fontWeight: 700, letterSpacing: -3, lineHeight: 1 }}>
            {profile.name}
          </div>
          <div style={{ display: "flex", fontSize: 40, color: "#b3b3ad", marginTop: 20, letterSpacing: -1 }}>
            {profile.role}
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 40 }}>
            {stack.map((tech) => (
              <div
                key={tech}
                style={{
                  display: "flex",
                  padding: "8px 16px",
                  borderRadius: 8,
                  border: "1px solid #3a3a37",
                  background: "#1a1a18",
                  fontSize: 22,
                  color: "#e8e8e4",
                }}
              >
                {tech}
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: "flex", fontSize: 22, color: "#34d399" }}>{profile.siteUrl.replace(/^https?:\/\//, "")}</div>
      </div>
    ),
    ogSize
  );
}
