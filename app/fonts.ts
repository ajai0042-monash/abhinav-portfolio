import { Inter, Rajdhani, Share_Tech_Mono } from "next/font/google";

// next/font self-hosts and subsets these at build time — no external requests, no
// @fontsource packages needed. Rajdhani carries the display/UI chrome (headings, nav,
// buttons, eyebrows); Share Tech Mono renders data readouts, tags, and telemetry-style
// labels; Inter is the reading font for long-form body copy (about/experience prose),
// where Rajdhani's condensed geometric letterforms would fatigue past a few lines.
export const rajdhani = Rajdhani({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-rajdhani",
  display: "swap",
});

export const shareTechMono = Share_Tech_Mono({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-share-tech-mono",
  display: "swap",
});

export const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});
