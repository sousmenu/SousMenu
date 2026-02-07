import { DishForm } from "@/components/pages/dashboard/restaurants/pages/dishes/forms/DishForm";
import { canAccessRestaurant } from "@/services/auth/auth";
import { fetchCategories } from "@/services/categories/categories";
import { fetchIngredients } from "@/services/ingredients/ingredients";
import { redirect } from "next/navigation";

interface DishesCreateProps {
  params: Promise<{ restaurantId: string }>;
}

export default async function DishesCreate({ params }: DishesCreateProps) {
  const { restaurantId } = await params;

  const user = await canAccessRestaurant(restaurantId);
  if (!user) redirect("/login");

  const [dishCategories, ingredientCategories, ingredients] = await Promise.all(
    [
      fetchCategories(restaurantId, "dish"),
      fetchCategories(restaurantId, "ingredient"),
      fetchIngredients(restaurantId),
    ],
  );

  return (
    <div className="flex flex-col gap-4">
      <p className="text-foreground font-bold text-lg md:text-xl">
        Nuovo Piatto
      </p>
      <DishForm
        ingredientCategories={ingredientCategories}
        dishCategories={dishCategories}
        ingredients={ingredients}
        restaurantId={restaurantId}
      />
    </div>
  );
}
