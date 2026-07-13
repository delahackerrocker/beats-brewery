import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "Beats Brewery | Original Music Licensing",
  description: "Lease original tracks or secure exclusive rights with clear, creator-friendly licensing.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
