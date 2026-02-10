import { Restaurant } from "@/types/models";

interface RestaurantInfoProps {
  restaurant: Restaurant;
}

export default function RestaurantInfo({ restaurant }: RestaurantInfoProps) {
  return (
    <div className="flex flex-col gap-1 px-4">
      <p className="font-semibold text-2xl">{restaurant.name}</p>
      <p className="text-sm">{restaurant.description}</p>
    </div>
  );
}
