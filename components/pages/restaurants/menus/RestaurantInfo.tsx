import { Restaurant } from "@/utils/types";
import { Avatar } from "@heroui/avatar";

interface RestaurantInfoProps {
  restaurant: Restaurant;
}

export default function RestaurantInfo({ restaurant }: RestaurantInfoProps) {
  return (
    <div className="flex flex-col items-center gap-2 mt-8 mb-4">
      <Avatar
        name={restaurant.name}
        size="lg"
        className="bg-primary text-background border border-default"
      />
      <p className="text-center font-medium text-xl">{restaurant.name}</p>
      <p className="text-sm text-center mx-8">
        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Velit maxime
        illo mollitia totam repellat.
      </p>
    </div>
  );
}
