import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "City of Xanthi — Πλατφόρμα Δημοτικών Υπηρεσιών",
  description: "Η Ξάνθη στα χέρια σας. Στάθμευση, αναφορές πολιτών, προσβασιμότητα.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="el" suppressHydrationWarning>
      <head>
        <link
          rel="stylesheet"
          href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
          crossOrigin=""
        />
      </head>
      <body className="antialiased overflow-hidden">
        {children}
      </body>
    </html>
  );
}
