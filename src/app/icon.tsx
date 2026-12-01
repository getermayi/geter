import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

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
          background: "#0A0F1C",
          borderRadius: 14,
          color: "#fff",
          fontSize: 30,
          fontWeight: 700,
          letterSpacing: -1,
        }}
      >
        G<span style={{ color: "#2F5BFF" }}>.</span>
      </div>
    ),
    size,
  );
}
