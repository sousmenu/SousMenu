import { IngredientForm } from "@/components/pages/dashboard/restaurants/pages/ingredients/forms/IngredientForm";
import { fetchIngredientById } from "@/services/ingredients";
import { notFound } from "next/navigation";

interface IngredientEditProps {
  params: Promise<{ ingredientId: string }>;
}

export default async function IngredientEdit({ params }: IngredientEditProps) {
  const { ingredientId } = await params;
  const ingredient = await fetchIngredientById(ingredientId);

  if (!ingredient) {
    notFound();
  }

  return (
    <div className="flex flex-col gap-4">
      <p className="text-foreground font-bold text-lg md:text-xl">
        Modifica ingrediente
      </p>
      <IngredientForm initialData={ingredient} />
    </div>
  );
}
