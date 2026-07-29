import type { Metadata } from "next";
import type { ReactNode } from "react";
import "../styles/style.css";
import "../styles/home/section-1.css";
import "../styles/home/section-2.css";
import "../styles/home/section-3.css";
import "../styles/home/section-4.css";
import "../styles/home/section-5.css";
import "../styles/home/section-6.css";
import "../styles/home/section-7.css";
import "../styles/home/footer.css";
import "../styles/home/homeScroll.css";
import "../styles/search.css";
import "../styles/detail.css";
import "../styles/detail-library.css";
import "../styles/auth.css";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Inkwell", template: "%s | Inkwell" },
  description: "A story library for the quotes, moments, characters, notes, and thoughts that stayed with you.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@2.44.0/tabler-icons.min.css" />
      </head>
      <body>{children}</body>
    </html>
  );
}
