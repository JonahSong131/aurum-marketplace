import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CLARÉVA — The Sunset Aperitivo | Alcohol-Free, Côte d'Azur Botanicals",
  description:
    "CLARÉVA is an alcohol-free aperitivo made for the sunset hour on yachts and terraces of the Côte d'Azur. Menton lemon peel, blood orange, rosemary, olive leaf and gentian root. Every ingredient, every batch, fully transparent. Founding batch now reserving via WhatsApp.",
  keywords: [
    "alcohol-free aperitivo",
    "non-alcoholic aperitif",
    "Côte d'Azur",
    "yacht drinks",
    "Monaco",
    "botanical aperitivo",
    "CLARÉVA",
  ],
  icons: {
    icon: { url: "/favicon.svg", type: "image/svg+xml" },
    apple: { url: "/favicon.svg", type: "image/svg+xml" },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-ink-900 text-gold-100 antialiased">
        <main className="min-h-screen">{children}</main>
      </body>
    </html>
  );
}
