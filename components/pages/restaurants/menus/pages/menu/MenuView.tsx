import { MenuDetailed, Restaurant } from "@/types/models";
import Header from "../../Header";

interface MenuViewProps {
  restaurant: Restaurant;
  menu: MenuDetailed;
}

export default function MenuView({ restaurant, menu }: MenuViewProps) {
  return (
    <div className="flex flex-col bg-background p-4 min-h-svh mx-auto md:rounded-t-2xl md:border md:border-default md:w-[65%] lg:w-[45%]">
      <Header restaurant={restaurant} />
      {JSON.stringify(menu)}
    </div>
  );
}
