import DishesView from "@/components/pages/dashboard/restaurants/pages/dishes/DishesView";
import { canAccessRestaurant } from "@/services/auth";
import { fetchDishCategories, fetchDishes } from "@/services/dishes";
import { fetchIngredients } from "@/services/ingredients";
import { redirect } from "next/navigation";

interface DishesProps {
  params: Promise<{ restaurantId: string }>;
}

export default async function Dishes({ params }: DishesProps) {
  const { restaurantId } = await params;

  const user = await canAccessRestaurant(restaurantId);
  if (!user) redirect("/login");

  const [dishes, ingredients, dishCategories] = await Promise.all([
    fetchDishes(restaurantId),
    fetchIngredients(restaurantId),
    fetchDishCategories(restaurantId),
  ]);

  return (
    <div className="flex flex-col gap-4">
      <p className="text-foreground font-bold text-lg md:text-xl">Piatti</p>
      <DishesView
        dishes={dishes}
        ingredients={ingredients}
        dishCategories={dishCategories}
      />
    </div>
  );
}
