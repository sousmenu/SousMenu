import MenusView from "@/components/pages/dashboard/restaurants/pages/menus/MenusView";
import { auth } from "@/lib/auth";
import { getDishesMap } from "@/services/dishes";
import { fetchMenus } from "@/services/menus";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export default async function Menus() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/login");
  }

  const [menus, dishesMap] = await Promise.all([fetchMenus(), getDishesMap()]);

  return (
    <div className="flex flex-col gap-4">
      <p className="text-foreground font-bold text-lg md:text-xl">Piatti</p>
      <MenusView menus={menus} dishesMap={dishesMap} />
    </div>
  );
}
