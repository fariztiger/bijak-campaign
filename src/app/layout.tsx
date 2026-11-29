import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/fredoka";
import "@fontsource-variable/nunito";
import "./globals.css";
import { AppShell } from "@/components/layout/AppShell";

const indexable = process.env.BIJAK_INDEXABLE === "true";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: { default: "BIJAK Production — Learn Smarter. Think Deeper. Build the Future.", template: "%s | BIJAK Production" },
  description: "Mathematics and Science publications and interactive learning experiences for Malaysian learners from kindergarten to secondary school.",
  openGraph: { title: "BIJAK Production", description: "Big Dreams Begin with Smart Learning.", type: "website", siteName: "BIJAK Production" },
  robots: indexable ? { index: true, follow: true } : { index: false, follow: false, nocache: true },
};
export const viewport: Viewport = { themeColor: "#6c3df0", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-present="false" data-paused="false">
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
