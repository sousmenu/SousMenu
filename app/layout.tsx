import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import { Providers } from "./providers";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SousMenu",
  description:
    "Gestisci i menu dei tuoi ristoranti in modo semplice ed efficiente.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it">
      <body className={`${montserrat.variable} antialiased md:w-7/8 mx-auto`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
