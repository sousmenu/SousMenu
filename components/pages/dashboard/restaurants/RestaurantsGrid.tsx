"use client";

import { RestaurantAvatar } from "@/components/common/RestaurantAvatar";
import { Restaurant } from "@/types/models";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface RestaurantsGridProps {
  restaurants: Restaurant[];
}

export default function RestaurantsGrid({ restaurants }: RestaurantsGridProps) {
  const pathname = usePathname();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2">
      {restaurants.map((restaurant) => (
        <Link
          href={`${pathname}/${restaurant._id}/menus`}
          key={restaurant._id}
          className="p-2 rounded-xl bg-background border border-default hover:bg-background/80 transition-colors cursor-pointer flex gap-2 items-center"
        >
          <RestaurantAvatar
            restaurantId={restaurant._id}
            name={restaurant.name}
          />
          <div>
            <p className="font-medium text-foreground">{restaurant.name}</p>
            <p className="text-foreground/80 text-sm">{restaurant.address}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
