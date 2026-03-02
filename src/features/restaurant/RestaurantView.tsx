import { Menu, Restaurant } from "@/types/models";
import Header from "./Header";
import MenusList from "./MenusList";
import RestaurantInfo from "./RestaurantInfo";

interface RestaurantViewProps {
  restaurant: Restaurant;
  menus: Menu[];
}

export default function RestaurantView({ restaurant, menus }: RestaurantViewProps) {
  return (
    <div className="flex flex-col gap-4 bg-background min-h-svh mx-auto lg:shadow-md lg:rounded-t-2xl lg:border lg:border-default lg:w-[45%] xl:w-[30%]">
      <Header restaurant={restaurant} />
      <RestaurantInfo restaurant={restaurant} />
      <MenusList menus={menus} />
    </div>
  );
}
