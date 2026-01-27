import { MenuForm } from "@/components/pages/dashboard/restaurants/pages/menus/forms/MenuForm";
import { fetchDishCategories, fetchDishes } from "@/services/dishes";

export default async function MenusCreate() {
  const [dishCategories, dishes] = await Promise.all([
    fetchDishCategories(),
    fetchDishes(),
  ]);

  return (
    <div className="flex flex-col gap-4">
      <p className="text-foreground font-bold text-lg md:text-xl">Nuovo Menu</p>
      <MenuForm dishCategories={dishCategories} dishes={dishes} />
    </div>
  );
}
