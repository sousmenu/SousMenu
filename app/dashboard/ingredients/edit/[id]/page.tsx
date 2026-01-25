import { EditIngredientForm } from "@/components/pages/ingredients/edit/EditIngredientForm";
import {
  fetchAllergens,
  fetchIngredientById,
  fetchIngredientCategories,
} from "@/services/ingredients";
import { notFound } from "next/navigation";

interface IngredientEditProps {
  params: Promise<{ id: string }>;
}

export default async function IngredientEdit({ params }: IngredientEditProps) {
  const { id } = await params;

  const [ingredient, ingredientCategories, allergens] = await Promise.all([
    fetchIngredientById(id),
    fetchIngredientCategories(),
    fetchAllergens(),
  ]);

  if (!ingredient) {
    notFound();
  }

  return (
    <div className="flex flex-col gap-4">
      <p className="text-foreground font-bold text-lg md:text-xl">
        Modifica ingrediente
      </p>
      <EditIngredientForm
        ingredientCategories={ingredientCategories}
        allergens={allergens}
        initialData={ingredient}
      />
    </div>
  );
}
