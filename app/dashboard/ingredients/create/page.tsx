import { IngredientForm } from "@/components/pages/ingredients/forms/IngredientForm";

export default async function IngredientsCreate() {
  return (
    <div className="flex flex-col gap-4">
      <p className="text-foreground font-bold text-lg md:text-xl">
        Nuovo ingrediente
      </p>
      <IngredientForm />
    </div>
  );
}
