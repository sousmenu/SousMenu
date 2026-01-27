import { DishForm } from "@/components/pages/dashboard/restaurants/pages/dishes/forms/DishForm";
import { fetchDishById, fetchDishCategories } from "@/services/dishes";
import { fetchIngredients } from "@/services/ingredients";
import { notFound } from "next/navigation";

interface DishEditProps {
  params: Promise<{ dishId: string }>;
}

export default async function DishEdit({ params }: DishEditProps) {
  const { dishId } = await params;
  const [dish, dishCategories, ingredients] = await Promise.all([
    fetchDishById(dishId),
    fetchDishCategories(),
    fetchIngredients(),
  ]);

  if (!dish) {
    notFound();
  }

  return (
    <div className="flex flex-col gap-4">
      <p className="text-foreground font-bold text-lg md:text-xl">
        Modifica piatto
      </p>
      <DishForm
        initialData={dish}
        dishCategories={dishCategories}
        ingredients={ingredients}
      />
    </div>
  );
}
