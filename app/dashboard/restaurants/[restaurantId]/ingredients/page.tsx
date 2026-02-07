import IngredientsView from "@/components/pages/dashboard/restaurants/pages/ingredients/IngredientsView";
import { canAccessRestaurant } from "@/services/auth/auth";
import { fetchCategories } from "@/services/categories/categories";
import { fetchIngredients } from "@/services/ingredients/ingredients";
import { redirect } from "next/navigation";

interface IngredientsProps {
  params: Promise<{ restaurantId: string }>;
}

export default async function Ingredients({ params }: IngredientsProps) {
  const { restaurantId } = await params;

  const user = await canAccessRestaurant(restaurantId);
  if (!user) redirect("/login");

  const [ingredients, ingredientCategories] = await Promise.all([
    fetchIngredients(restaurantId),
    fetchCategories(restaurantId, "ingredient"),
  ]);

  return (
    <div className="flex flex-col gap-4">
      <p className="text-foreground font-bold text-lg md:text-xl">
        Ingredienti
      </p>
      <IngredientsView
        ingredients={ingredients}
        ingredientCategories={ingredientCategories}
      />
    </div>
  );
}
