import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Indian Beauty Startups Leads",
  description:
    "Curated list of Indian beauty product startups with Instagram presence for lead generation.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
