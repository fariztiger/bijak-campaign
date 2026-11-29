import { ImageResponse } from "next/og";

export const alt = "BIJAK Production — Learn Smarter. Think Deeper. Build the Future.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "linear-gradient(135deg,#150b52,#4b1fb8 55%,#ff4fa3)", color: "#fff" }}>
        <div style={{ fontSize: 34, letterSpacing: 8, color: "#ffc933", display: "flex" }}>BIJAK PRODUCTION</div>
        <div style={{ fontSize: 88, fontWeight: 800, lineHeight: 1.05, marginTop: 24, display: "flex" }}>Big Dreams Begin with Smart Learning.</div>
        <div style={{ fontSize: 34, marginTop: 28, opacity: 0.9, display: "flex" }}>Mathematics & Science · Kindergarten to Form 5</div>
      </div>
    ),
    size,
  );
}
