import { DishForm } from "@/components/pages/dashboard/restaurants/pages/dishes/forms/DishForm";
import { auth } from "@/lib/auth";
import { fetchDishCategories } from "@/services/dishes";
import { fetchIngredients } from "@/services/ingredients";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export default async function DishesCreate() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/login");
  }

  const [dishCategories, ingredients] = await Promise.all([
    fetchDishCategories(),
    fetchIngredients(),
  ]);

  return (
    <div className="flex flex-col gap-4">
      <p className="text-foreground font-bold text-lg md:text-xl">
        Nuovo Piatto
      </p>
      <DishForm dishCategories={dishCategories} ingredients={ingredients} />
    </div>
  );
}
