import MenusView from "@/components/pages/dashboard/restaurants/pages/menus/MenusView";
import { auth } from "@/lib/auth";
import { canAccessRestaurant } from "@/services/auth";
import { fetchDishes } from "@/services/dishes";
import { fetchMenus } from "@/services/menus";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

interface MenusProps {
  params: Promise<{ restaurantId: string }>;
}

export default async function Menus({ params }: MenusProps) {
  const { restaurantId } = await params;

  const user = await canAccessRestaurant(restaurantId);
  if (!user) redirect("/login");

  const [menus, dishes] = await Promise.all([fetchMenus(), fetchDishes()]);

  return (
    <div className="flex flex-col gap-4">
      <p className="text-foreground font-bold text-lg md:text-xl">Piatti</p>
      <MenusView menus={menus} dishes={dishes} />
    </div>
  );
}
