import { IngredientForm } from "@/components/pages/dashboard/restaurants/pages/ingredients/forms/IngredientForm";
import { canAccessRestaurant } from "@/services/auth";
import { redirect } from "next/navigation";

interface IngredientsCreateProps {
  params: Promise<{ restaurantId: string }>;
}

export default async function IngredientsCreate({
  params,
}: IngredientsCreateProps) {
  const { restaurantId } = await params;

  const user = await canAccessRestaurant(restaurantId);
  if (!user) redirect("/login");

  return (
    <div className="flex flex-col gap-4">
      <p className="text-foreground font-bold text-lg md:text-xl">
        Nuovo ingrediente
      </p>
      <IngredientForm restaurantId={restaurantId} />
    </div>
  );
}
