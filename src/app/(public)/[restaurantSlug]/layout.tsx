import QRFloating from "@/features/public/restaurant/QRFloating";
import { fetchRestaurantBySlug } from "@/services/restaurants";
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
      restaurant.description ?? `Scopri il menu di ${restaurant.name}`,
    openGraph: {
      title: `${restaurant.name} | SousMenu`,
      description:
        restaurant.description ?? `Scopri il menu di ${restaurant.name}`,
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

export default async function RestaurantLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ restaurantSlug: string }>;
}) {
  const { restaurantSlug } = await params;

  return (
    <div className="bg-content2 lg:pt-8">
      <div className="flex flex-col bg-background min-h-svh mx-auto lg:shadow-md lg:rounded-t-2xl lg:border lg:border-default lg:w-[45%] xl:w-[30%]">
        {children}
      </div>
      <QRFloating restaurantSlug={restaurantSlug} />
    </div>
  );
}
