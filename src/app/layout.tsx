import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BOBE Florian | Coaching & Art Digital",
  description:
    "Coaching en art digital, commissions d'illustrations et formations par BOBE Florian. Passez au niveau supérieur.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
