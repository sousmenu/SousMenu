import { IngredientForm } from "@/components/pages/ingredients/create/IngredientForm";
import { fetchAllergens } from "@/services/ingredients";

export default async function IngredientsCreate() {
  const allergens = await fetchAllergens();

  return (
    <div className="flex flex-col gap-4">
      <p className="text-foreground font-bold text-lg md:text-xl">
        Nuovo ingrediente
      </p>
      <IngredientForm allergens={allergens}/>
    </div>
  );
}
