import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import { Providers } from "./providers";
import "./globals.css";

const space_grotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SousMenu – Il tuo menu, sempre sotto controllo.",
  description:
    "SousMenu è l’assistente digitale per gestire e aggiornare menu in tempo reale. Prezzi, piatti e disponibilità sempre corretti, ovunque vengano visualizzati.",

  openGraph: {
    title: "SousMenu – Il tuo menu, sempre sotto controllo.",
    description:
      "SousMenu è l’assistente digitale per gestire e aggiornare menu in tempo reale. Prezzi, piatti e disponibilità sempre corretti, ovunque vengano visualizzati.",
    url: "https://sousmenu.it",
    siteName: "SousMenu",
    locale: "it_IT",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "SousMenu – Il tuo menu, sempre sotto controllo.",
    description:
      "SousMenu è l’assistente digitale per gestire e aggiornare menu in tempo reale. Prezzi, piatti e disponibilità sempre corretti, ovunque vengano visualizzati.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it">
      <body className={`${space_grotesk.className} antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
