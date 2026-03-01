import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "SousMenu",
    short_name: "SousMenu",
    description:
      "SousMenu è l’assistente digitale per gestire e aggiornare menu in tempo reale. Prezzi, piatti e disponibilità sempre corretti, ovunque vengano visualizzati.",
    start_url: "/dashboard/restaurants",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#ffffff",
    icons: [
      {
        src: "/manifest/icon-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/manifest/icon-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
