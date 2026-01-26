import MenusView from "@/components/pages/menus/MenusView";
import { fetchMenus } from "@/services/menus";

export default async function Menus() {
  const menus = await fetchMenus();

  return (
    <div className="flex flex-col gap-4">
      <p className="text-foreground font-bold text-lg md:text-xl">Piatti</p>
      <MenusView menus={menus} />
    </div>
  );
}
