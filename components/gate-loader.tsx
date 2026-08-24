"use client";

import dynamic from "next/dynamic";

// The ssr:false option only works when the dynamic() call lives inside a Client Component
// (Next.js 16 rejects it in Server Components) — this wrapper is that Client Component, kept
// import-only so app/layout.tsx (a Server Component) can still pull it in directly. Gate itself
// never reaches the server-rendered HTML: search engines and no-JS visitors see the real page
// content immediately, never a locked overlay.
const Gate = dynamic(() => import("@/components/gate").then((m) => m.Gate), { ssr: false });

export function GateLoader() {
  return <Gate />;
}
