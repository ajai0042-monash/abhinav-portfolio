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
          backgroundColor: "#080c14",
          border: "2px solid rgba(0,180,255,0.35)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontSize: 24,
            color: "#00b4ff",
            fontFamily: "sans-serif",
            letterSpacing: "2px",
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
            color: "#e8f1fa",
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
            color: "rgba(232,241,250,0.7)",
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
