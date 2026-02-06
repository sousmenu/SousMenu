import { MenuForm } from "@/components/pages/dashboard/restaurants/pages/menus/forms/MenuForm";
import { canAccessRestaurant } from "@/services/auth";
import { fetchCategories } from "@/services/categories";
import { fetchDishes } from "@/services/dishes";
import { fetchMenuById } from "@/services/menus";
import { notFound, redirect } from "next/navigation";

interface MenuEditProps {
  params: Promise<{ restaurantId: string; menuId: string }>;
}

export default async function MenuEdit({ params }: MenuEditProps) {
  const { restaurantId, menuId } = await params;

  const user = await canAccessRestaurant(restaurantId);
  if (!user) redirect("/login");

  const [categories, dishes, menu] = await Promise.all([
    fetchCategories(restaurantId),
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
        categories={categories}
        products={dishes}
        initialData={menu}
        restaurantId={restaurantId}
      />
    </div>
  );
}
