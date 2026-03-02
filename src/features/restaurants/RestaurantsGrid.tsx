"use client";

import { RestaurantAvatar } from "@/components/common/RestaurantAvatar";
import EmptyState from "@/components/UI/EmptyState";
import { Restaurant } from "@/types/models";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface RestaurantsGridProps {
  restaurants: Restaurant[];
}

export default function RestaurantsGrid({ restaurants }: RestaurantsGridProps) {
  const pathname = usePathname();

  if (restaurants.length === 0) {
    return <EmptyState description="Nessun ristorante trovato" />;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {restaurants.map((restaurant) => (
        <RestaurantCard
          key={restaurant._id}
          restaurant={restaurant}
          baseUrl={pathname}
        />
      ))}
    </div>
  );
}

function RestaurantCard({
  restaurant,
  baseUrl,
}: {
  restaurant: Restaurant;
  baseUrl: string;
}) {
  return (
    <Link
      href={`${baseUrl}/${restaurant._id}/menus`}
      className="p-2 rounded-xl bg-background border border-default hover:border-primary/50 transition-all group flex gap-3 items-center"
    >
      <div className="shrink-0 transition-transform group-hover:scale-105">
        <RestaurantAvatar
          restaurantId={restaurant._id}
          name={restaurant.name}
        />
      </div>
      <div className="flex flex-col min-w-0">
        <p className="font-medium text-foreground truncate">
          {restaurant.name}
        </p>
        <p className="text-default-600 text-xs truncate">
          {restaurant.address}
        </p>
      </div>
    </Link>
  );
}
