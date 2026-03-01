import { Menu } from "@/types/models";
import Header from "./Header";
import MenusList from "./MenusList";
import { Restaurant } from "@/features/restaurants/types";
import RestaurantInfo from "./RestaurantInfo";

interface MenusViewProps {
  restaurant: Restaurant;
  menus: Menu[];
}

export default function MenusView({ restaurant, menus }: MenusViewProps) {
  return (
    <div className="flex flex-col gap-4 bg-background min-h-svh mx-auto lg:shadow-md lg:rounded-t-2xl lg:border lg:border-default lg:w-[45%] xl:w-[30%]">
      <Header restaurant={restaurant} />
      <RestaurantInfo restaurant={restaurant} />
      <MenusList menus={menus} />
    </div>
  );
}
