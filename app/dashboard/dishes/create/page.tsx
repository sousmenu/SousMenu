import { DishForm } from "@/components/pages/dishes/create/DishForm";
import { fetchIngredients } from "@/services/ingredients";

export default async function DishesCreate() {
  const ingredients = await fetchIngredients();

  return (
    <div className="flex flex-col gap-4">
      <p className="text-foreground font-bold text-lg md:text-xl">
        Nuovo Piatto
      </p>
      <DishForm ingredients={ingredients} />
    </div>
  );
}
