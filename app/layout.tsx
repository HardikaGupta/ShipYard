// app/layout.tsx
import type { ReactNode } from "react";
import { Inter } from "next/font/google";
import "./globals.css";

// next/font downloads the font at build time and self-hosts it.
// No <link> to Google Fonts is needed.
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}