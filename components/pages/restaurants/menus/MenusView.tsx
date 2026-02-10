import { Menu, Restaurant } from "@/types/models";
import Header from "./Header";
import RestaurantInfo from "./RestaurantInfo";
import MenusList from "./MenusList";

interface MenusViewProps {
  restaurant: Restaurant;
  menus: Menu[];
}

export default function MenusView({ restaurant, menus }: MenusViewProps) {
  return (
    <div className="flex flex-col gap-4 bg-background min-h-svh mx-auto md:shadow-md md:rounded-t-2xl md:border md:border-default md:w-[60%] lg:w-[45%] xl:w-[30%]">
      <Header restaurant={restaurant} />
      <RestaurantInfo restaurant={restaurant} />
      <MenusList menus={menus} />
    </div>
  );
}
