import { Restaurant } from "@/types/models";
import { Avatar } from "@heroui/avatar";

interface RestaurantInfoProps {
  restaurant: Restaurant;
}

export default function RestaurantInfo({ restaurant }: RestaurantInfoProps) {
  return (
    <div className="flex flex-col items-center gap-2 mt-8 mb-4">
      <Avatar
        name={restaurant.name}
        className="bg-primary text-background border border-default w-24 h-24 md:w-30 md:h-30 text-xl"
      />
      <p className="text-center font-medium text-xl">{restaurant.name}</p>
      <p className="text-sm text-center mx-8">{restaurant.description}</p>
    </div>
  );
}
