import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Neev Data Redesign 1",
  description: "A modern CSR redesign for Neev Data built with Next.js, GSAP, and smooth scrolling."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
