import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const ogSize = { width: 1200, height: 630 };

export function renderOgImage({ eyebrow, title, footer }: { eyebrow: string; title: string; footer?: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "radial-gradient(120% 90% at 100% 0%, rgba(159,184,160,0.18), transparent 55%), #0B0B0C",
          color: "#EDEDED",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 28, color: "#8A8A8F" }}>
          <div style={{ width: 14, height: 14, borderRadius: 99, background: "#9FB8A0" }} />
          {siteConfig.domain}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 28, color: "#9FB8A0" }}>{eyebrow}</div>
          <div style={{ fontSize: title.length > 48 ? 64 : 80, fontWeight: 700, lineHeight: 1.08, letterSpacing: -2 }}>
            {title}
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#8A8A8F" }}>{footer ?? siteConfig.author.name}</div>
      </div>
    ),
    ogSize,
  );
}
