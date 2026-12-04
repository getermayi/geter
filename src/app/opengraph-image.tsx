import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = "Geter Mayi · AI systems, software & growth for business";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const headline = site.hero.headline.map((s) => s.text).join(" ");
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#F6F5F1",
          color: "#0B0D12",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", fontSize: 32, fontWeight: 700, letterSpacing: -1 }}>
          Geter Mayi<span style={{ color: "#2F5BFF" }}>.</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.02, letterSpacing: -3, maxWidth: 980 }}>{headline}</div>
          <div style={{ fontSize: 26, color: "#5D6270" }}>AI agents · Software · Apps · Growth · Itanagar</div>
        </div>
      </div>
    ),
    size,
  );
}
