import { CreateIngredientForm } from "@/components/pages/ingredients/create/CreateIngredientForm";
import {
  fetchAllergens,
  fetchIngredientCategories,
} from "@/services/ingredients";

export default async function IngredientsCreate() {
  const [ingredientCategories, allergens] = await Promise.all([
    fetchIngredientCategories(),
    fetchAllergens(),
  ]);

  return (
    <div className="flex flex-col gap-4">
      <p className="text-foreground font-bold text-lg md:text-xl">
        Nuovo ingrediente
      </p>
      <CreateIngredientForm
        allergens={allergens}
        ingredientCategories={ingredientCategories}
      />
    </div>
  );
}
