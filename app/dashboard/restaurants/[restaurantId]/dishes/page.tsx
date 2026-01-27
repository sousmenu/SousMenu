import DishesView from "@/components/pages/dashboard/restaurants/pages/dishes/DishesView";
import { auth } from "@/lib/auth";
import { fetchDishes, getDishCategoriesMap } from "@/services/dishes";
import { getIngredientsMap } from "@/services/ingredients";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export default async function Dishes() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/login");
  }

  const [dishes, ingredientsMap, dishCategoriesMap] = await Promise.all([
    fetchDishes(),
    getIngredientsMap(),
    getDishCategoriesMap(),
  ]);

  return (
    <div className="flex flex-col gap-4">
      <p className="text-foreground font-bold text-lg md:text-xl">Piatti</p>
      <DishesView
        dishes={dishes}
        ingredientsMap={ingredientsMap}
        dishCategoriesMap={dishCategoriesMap}
      />
    </div>
  );
}
