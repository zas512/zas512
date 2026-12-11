import { profile } from "@/lib/data";
import { ImageResponse } from "next/og";

export const alt = "Zain Ali — Full-Stack AI Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        width: "100%",
        height: "100%",
        padding: 90,
        background: "linear-gradient(120deg, #101727, #17434a)",
        color: "#f7fafc",
      }}
    >
      <div
        style={{
          width: 76,
          height: 6,
          background: "#6ce6bd",
          marginBottom: 35,
        }}
      />
      <div
        style={{ fontSize: 112, fontWeight: 700, letterSpacing: "-0.045em" }}
      >
        {profile.name}
      </div>
      <div style={{ fontSize: 49, color: "#a6f0da" }}>{profile.role}</div>
      <div style={{ fontSize: 27, color: "#c4d6df", marginTop: 34 }}>
        Applied AI · SaaS products · Real-time voice systems
      </div>
    </div>,
    size,
  );
}
