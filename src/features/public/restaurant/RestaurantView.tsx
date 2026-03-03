import { Menu, Restaurant } from "@/types/models";
import MenusList from "./MenusList";
import RestaurantInfo from "./RestaurantInfo";
import Header from "./Header";

interface RestaurantViewProps {
  restaurant: Restaurant;
  menus: Menu[];
}

export default function RestaurantView({
  restaurant,
  menus,
}: RestaurantViewProps) {
  return (
    <div className="flex flex-col gap-4">
      <Header restaurant={restaurant} />
      <RestaurantInfo restaurant={restaurant} />
      <MenusList menus={menus} restaurantSlug={restaurant.slug} />
    </div>
  );
}
