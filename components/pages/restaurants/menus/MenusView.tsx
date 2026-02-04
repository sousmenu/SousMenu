import { Menu, Restaurant } from "@/utils/types";
import Header from "./Header";
import RestaurantInfo from "./RestaurantInfo";
import MenusList from "./MenusList";

interface MenusViewProps {
  restaurant: Restaurant;
  menus: Menu[];
}

export default function MenusView({ restaurant, menus }: MenusViewProps) {
  return (
    <>
      <Header restaurant={restaurant} />
      <RestaurantInfo restaurant={restaurant} />
      <MenusList menus={menus} />
    </>
  );
}
