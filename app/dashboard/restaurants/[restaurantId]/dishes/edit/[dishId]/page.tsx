import { DishForm } from "@/components/pages/dashboard/restaurants/pages/dishes/forms/DishForm";
import { canAccessRestaurant } from "@/services/auth";
import { fetchCategories } from "@/services/categories";
import { fetchDishById } from "@/services/dishes";
import { fetchIngredients } from "@/services/ingredients";
import { notFound, redirect } from "next/navigation";

interface DishEditProps {
  params: Promise<{ restaurantId: string; dishId: string }>;
}

export default async function DishEdit({ params }: DishEditProps) {
  const { restaurantId, dishId } = await params;

  const user = await canAccessRestaurant(restaurantId);
  if (!user) redirect("/login");

  const [dish, dishCategories, ingredients] = await Promise.all([
    fetchDishById(dishId, restaurantId),
    fetchCategories(restaurantId, "dish"),
    fetchIngredients(restaurantId),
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
        restaurantId={restaurantId}
      />
    </div>
  );
}
