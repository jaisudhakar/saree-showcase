import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource/anton";
import "@fontsource/cinzel/500.css";
import "@fontsource/cinzel/700.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "NOOLAM · Kanchipuram Silk — Woven for the Divine",
  description:
    "NOOLAM brings the temple looms of Kanchipuram home: Kanjivaram silk in heritage colours, bordered in real zari and finished by hand.",
};

export const viewport: Viewport = { themeColor: "#3a0d12" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: browser extensions (e.g. Grammarly) add attributes to <html>/<body>
    // before React hydrates; this ignores those attribute differences on these two tags only.
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
