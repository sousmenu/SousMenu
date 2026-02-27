import { RestaurantAvatar } from "@/components/common/RestaurantAvatar";
import { Restaurant } from "@/types/models";

interface RestaurantInfoProps {
  restaurant: Restaurant;
}

export default function RestaurantInfo({ restaurant }: RestaurantInfoProps) {
  return (
    <div className="flex flex-col gap-1 px-4">
      <RestaurantAvatar
        restaurantId={restaurant._id}
        name={restaurant.name}
        size={72}
      />
      <p className="font-semibold text-2xl">{restaurant.name}</p>
      <p className="text-sm whitespace-pre-wrap">{restaurant.description}</p>
    </div>
  );
}
