import { ImageResponse } from "next/og";
import { identity, intro } from "./profile";

export const alt = `${identity.name} — ${intro.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ background: "#f7f7f5", color: "#16181d", display: "flex", flexDirection: "column", justifyContent: "center", width: "100%", height: "100%", padding: 88 }}>
      <div style={{ color: "#55585e", fontSize: 28, display: "flex" }}>{identity.name} · {intro.role}</div>
      <div style={{ width: 80, height: 5, background: "#b53c0b", marginTop: 32, marginBottom: 32 }} />
      <div style={{ fontSize: 62, fontWeight: 500, lineHeight: 1.12, maxWidth: 970, display: "flex" }}>{intro.headline}</div>
      <div style={{ marginTop: 36, fontSize: 27, display: "flex" }}>Bucharest, Romania</div>
    </div>,
    size,
  );
}
