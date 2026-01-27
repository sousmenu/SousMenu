import { MenuForm } from "@/components/pages/dashboard/restaurants/pages/menus/forms/MenuForm";
import {
  fetchDishById,
  fetchDishCategories,
  fetchDishes,
} from "@/services/dishes";
import { fetchIngredients } from "@/services/ingredients";
import { fetchMenuById } from "@/services/menus";
import { notFound } from "next/navigation";

interface MenuEditProps {
  params: Promise<{ menuId: string }>;
}

export default async function MenuEdit({ params }: MenuEditProps) {
  const { menuId } = await params;
  const [dishCategories, dishes, menu] = await Promise.all([
    fetchDishCategories(),
    fetchDishes(),
    fetchMenuById(menuId),
  ]);

  if (!menu) {
    notFound();
  }

  return (
    <div className="flex flex-col gap-4">
      <p className="text-foreground font-bold text-lg md:text-xl">
        Modifica menu
      </p>
      <MenuForm dishCategories={dishCategories} dishes={dishes} initialData={menu}/>
    </div>
  );
}
