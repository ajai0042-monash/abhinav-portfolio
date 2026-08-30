import type { Metadata, Viewport } from "next";
import { inter, rajdhani, shareTechMono } from "@/app/fonts";
import { ThemeProvider } from "@/components/theme-provider";
import { GateLoader } from "@/components/gate-loader";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { profile, siteUrl } from "@/lib/data";
import "./globals.css";

const title = `${profile.name} — ${profile.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: `%s — ${profile.name}`,
  },
  description: profile.summary,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    title,
    description: profile.summary,
    siteName: `${profile.name} — Portfolio`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: profile.summary,
    images: ["/opengraph-image"],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#eaf2fa" },
    { media: "(prefers-color-scheme: dark)", color: "#080c14" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`h-full antialiased ${rajdhani.variable} ${shareTechMono.variable} ${inter.variable}`}
    >
      <body className="min-h-full flex flex-col bg-bg text-fg font-sans">
        <ThemeProvider>
          <GateLoader />
          <Nav />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
