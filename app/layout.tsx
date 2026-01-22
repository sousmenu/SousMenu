import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import Sidebar from "@/components/navigation/Sidebar";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tablely",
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
      <body className={`${montserrat.variable} antialiased`}>
        <Providers>
          <div className="flex max-h-screen min-h-screen">
            <Sidebar />
            <div className="flex-1 p-4">{children}</div>
          </div>
        </Providers>
      </body>
    </html>
  );
}
