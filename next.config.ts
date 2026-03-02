import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sousmenu.it", // Inserisci qui solo il dominio del tuo CDN
        port: "",
      },
    ],
  },
};

export default nextConfig;
