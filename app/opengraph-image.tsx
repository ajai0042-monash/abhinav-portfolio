import { ImageResponse } from "next/og";
import { profile } from "@/lib/data";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          backgroundColor: "#0a0a0a",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontSize: 24,
            color: "rgba(255,255,255,0.7)",
            fontFamily: "sans-serif",
            letterSpacing: "1px",
            textTransform: "uppercase",
          }}
        >
          {profile.location} — {profile.university}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 92,
            fontWeight: 700,
            color: "#ffffff",
            marginTop: 28,
            letterSpacing: "0.01em",
            textTransform: "uppercase",
            lineHeight: 0.95,
            fontFamily: "sans-serif",
          }}
        >
          {profile.name}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 30,
            color: "rgba(255,255,255,0.7)",
            marginTop: 20,
            fontFamily: "sans-serif",
            textTransform: "uppercase",
            letterSpacing: "1px",
          }}
        >
          {profile.role}
        </div>
      </div>
    ),
    { ...size }
  );
}
