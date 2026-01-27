import IngredientsView from "@/components/pages/dashboard/restaurants/pages/ingredients/IngredientsView";
import { fetchIngredients } from "@/services/ingredients";

export default async function Ingredients() {
  const ingredients = await fetchIngredients();

  return (
    <div className="flex flex-col gap-4">
      <p className="text-foreground font-bold text-lg md:text-xl">
        Ingredienti
      </p>
      <IngredientsView ingredients={ingredients} />
    </div>
  );
}
