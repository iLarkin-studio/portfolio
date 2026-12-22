import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/hanken-grotesk";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import "./selected-work.css";
import { identity, intro } from "./profile";

export const metadata: Metadata = {
  title: `${identity.name} | ${intro.role}`,
  description:
    "Frontend lead for enterprise headless CMS. Igor Zhavoronkin builds multi-brand Next.js platforms and leads frontend teams.",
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
      <body>{children}</body>
    </html>
  );
}
