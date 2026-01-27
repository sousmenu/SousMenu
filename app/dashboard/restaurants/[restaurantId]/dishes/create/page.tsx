import { DishForm } from "@/components/pages/dashboard/restaurants/pages/dishes/forms/DishForm";
import { fetchDishCategories } from "@/services/dishes";
import { fetchIngredients } from "@/services/ingredients";

export default async function DishesCreate() {
  const [dishCategories, ingredients] = await Promise.all([
    fetchDishCategories(),
    fetchIngredients(),
  ]);

  return (
    <div className="flex flex-col gap-4">
      <p className="text-foreground font-bold text-lg md:text-xl">
        Nuovo Piatto
      </p>
      <DishForm dishCategories={dishCategories} ingredients={ingredients} />
    </div>
  );
}
