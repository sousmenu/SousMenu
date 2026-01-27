import MenusView from "@/components/pages/dashboard/restaurants/pages/menus/MenusView";
import { getDishesMap } from "@/services/dishes";
import { fetchMenus } from "@/services/menus";

export default async function Menus() {
  const [menus, dishesMap] = await Promise.all([fetchMenus(), getDishesMap()]);

  return (
    <div className="flex flex-col gap-4">
      <p className="text-foreground font-bold text-lg md:text-xl">Piatti</p>
      <MenusView menus={menus} dishesMap={dishesMap} />
    </div>
  );
}
