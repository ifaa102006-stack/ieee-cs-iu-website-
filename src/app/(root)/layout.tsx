import "@/app/globals.css";
import { fontVariablesClass } from "@/lib/fonts";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://ieee-cs-iu.vercel.app"
  ),
  title: "IEEE Computer Society — Al-Isra University",
  description:
    "Official chapter portal for the IEEE Computer Society Student Branch Chapter at Al-Isra University.",
};

export default function RootEntryLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={fontVariablesClass}>
      <head>
        <link rel="icon" href="/brand/cs-iu-icon-512.png" type="image/png" />
      </head>
      <body className="bg-navy text-white min-h-screen">{children}</body>
    </html>
  );
}
