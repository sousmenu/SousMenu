import { IngredientForm } from "@/components/pages/dashboard/restaurants/pages/ingredients/forms/IngredientForm";

export default function IngredientsCreate() {
  return (
    <div className="flex flex-col gap-4">
      <p className="text-foreground font-bold text-lg md:text-xl">
        Nuovo ingrediente
      </p>
      <IngredientForm />
    </div>
  );
}
