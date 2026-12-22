import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/hanken-grotesk";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import "./selected-work.css";
import { origin, pageMetadata } from "./seo";
import SiteFooter from "./site-footer";

export const metadata: Metadata = {
  ...pageMetadata("/"),
  ...(origin ? { metadataBase: new URL(origin) } : process.env.VERCEL_URL ? { metadataBase: new URL(`https://${process.env.VERCEL_URL}`) } : {}),
};

const restoreTheme = `
  try {
    const theme = localStorage.getItem("ilarkin-theme");
    if (theme === "light" || theme === "dark") {
      document.documentElement.dataset.theme = theme;
    }
  } catch {
    // The system theme still works when storage is unavailable.
  }
`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: restoreTheme }} />
      </head>
      <body>{children}<SiteFooter /></body>
    </html>
  );
}
