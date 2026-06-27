import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Derlings — Packed Desserts, launching soon",
  description:
    "Small-batch desserts, sealed fresh and made to arrive at their best. Handcrafted in India. Be the first to taste.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
