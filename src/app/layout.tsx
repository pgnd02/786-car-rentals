import type { Metadata } from "next";
import "./globals.css";
import { ClientBody } from "./ClientBody";

export const metadata: Metadata = {
  title: "786 Rentals | Melbourne Based Luxury Car Rentals",
  description: "Melbourne based luxury car rental business offering flexible and dependable car rental solutions. Short term, long term, chauffeur, and accident replacement vehicles available.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        {/* Preload logo for instant display */}
        <link
          rel="preload"
          href="/images/logo.png"
          as="image"
          type="image/png"
        />
      </head>
      <body className="antialiased">
        <ClientBody>{children}</ClientBody>
      </body>
    </html>
  );
}
