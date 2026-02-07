import { IngredientForm } from "@/components/pages/dashboard/restaurants/pages/ingredients/forms/IngredientForm";
import { canAccessRestaurant } from "@/services/auth/auth";
import { fetchCategories } from "@/services/categories/categories";
import { fetchIngredientById } from "@/services/ingredients/ingredients";
import { notFound, redirect } from "next/navigation";

interface IngredientEditProps {
  params: Promise<{ restaurantId: string; ingredientId: string }>;
}

export default async function IngredientEdit({ params }: IngredientEditProps) {
  const { restaurantId, ingredientId } = await params;

  const user = await canAccessRestaurant(restaurantId);
  if (!user) redirect("/login");

  const [ingredient, ingredientCategories] = await Promise.all([
    fetchIngredientById(ingredientId, restaurantId),
    fetchCategories(restaurantId, "ingredient"),
  ]);
  if (!ingredient) {
    notFound();
  }

  return (
    <div className="flex flex-col gap-4">
      <p className="text-foreground font-bold text-lg md:text-xl">
        Modifica ingrediente
      </p>
      <IngredientForm
        initialData={ingredient}
        restaurantId={restaurantId}
        ingredientCategories={ingredientCategories}
      />
    </div>
  );
}
