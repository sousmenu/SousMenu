import { fetchRestaurantBySlug } from "@/services/restaurants/restaurants";
import { Metadata } from "next";

export async function generateMetadata(props: {
  params: Promise<{ restaurantSlug: string }>;
}): Promise<Metadata> {
  const params = await props.params;
  const restaurant = await fetchRestaurantBySlug(params.restaurantSlug);

  if (!restaurant) {
    return {
      title: "Ristorante non trovato | SousMenu",
    };
  }

  return {
    title: `${restaurant.name} | SousMenu`,
    description:
      restaurant.description.replaceAll("\\n", " ") ??
      `Scopri il menu di ${restaurant.name}`,
    openGraph: {
      title: `${restaurant.name} | SousMenu`,
      description:
        restaurant.description.replaceAll("\\n", " ") ??
        `Scopri il menu di ${restaurant.name}`,
      images: [
        {
          url: `${process.env.NEXT_PUBLIC_CDN_URL}/restaurants/${restaurant._id}/logo.jpg`,
          width: 1080,
          height: 1080,
        },
        {
          url: "/opengraph-image.png",
          width: 1200,
          height: 630,
        },
      ],
    },
  };
}

export default function RestaurantLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <div>{children}</div>;
}
