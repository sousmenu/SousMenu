import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "../globals.css";
import Sidebar from "@/components/navigation/Sidebar";
import Navbar from "@/components/navigation/Navbar";
import { Providers } from "../providers";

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
          <div className="flex flex-col lg:flex-row max-h-screen min-h-screen">
            <Sidebar />
            <Navbar />
            <div className="flex-1 p-4 overflow-y-auto">{children}</div>
          </div>
        </Providers>
      </body>
    </html>
  );
}
