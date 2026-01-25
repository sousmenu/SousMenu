import IngredientsClient from "@/components/pages/ingredients/IngredientsClient";
import { fetchIngredients } from "@/services/ingredients";

export default async function Ingredients() {
  const ingredients = await fetchIngredients();

  return (
    <div className="flex flex-col gap-4">
      <p className="text-foreground font-bold text-lg md:text-xl">
        Ingredienti
      </p>
      <IngredientsClient ingredients={ingredients} />
    </div>
  );
}
