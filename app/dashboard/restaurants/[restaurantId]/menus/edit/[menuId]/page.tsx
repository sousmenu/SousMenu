import { MenuForm } from "@/components/pages/dashboard/restaurants/pages/menus/forms/MenuForm";
import { auth } from "@/lib/auth";
import { canAccessRestaurant } from "@/services/auth";
import { fetchDishCategories, fetchDishes } from "@/services/dishes";
import { fetchMenuById } from "@/services/menus";
import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";

interface MenuEditProps {
  params: Promise<{ restaurantId: string; menuId: string }>;
}

export default async function MenuEdit({ params }: MenuEditProps) {
  const { restaurantId, menuId } = await params;

  const user = await canAccessRestaurant(restaurantId);
  if (!user) redirect("/login");

  const [dishCategories, dishes, menu] = await Promise.all([
    fetchDishCategories(),
    fetchDishes(restaurantId),
    fetchMenuById(menuId, restaurantId),
  ]);
  if (!menu) {
    notFound();
  }

  return (
    <div className="flex flex-col gap-4">
      <p className="text-foreground font-bold text-lg md:text-xl">
        Modifica menu
      </p>
      <MenuForm
        dishCategories={dishCategories}
        dishes={dishes}
        initialData={menu}
        restaurantId={restaurantId}
      />
    </div>
  );
}
