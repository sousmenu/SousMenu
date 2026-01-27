import { DishForm } from "@/components/pages/dashboard/restaurants/pages/dishes/forms/DishForm";
import { auth } from "@/lib/auth";
import { fetchDishById, fetchDishCategories } from "@/services/dishes";
import { fetchIngredients } from "@/services/ingredients";
import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";

interface DishEditProps {
  params: Promise<{ dishId: string }>;
}

export default async function DishEdit({ params }: DishEditProps) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/login");
  }

  const { dishId } = await params;
  const [dish, dishCategories, ingredients] = await Promise.all([
    fetchDishById(dishId),
    fetchDishCategories(),
    fetchIngredients(),
  ]);

  if (!dish) {
    notFound();
  }

  return (
    <div className="flex flex-col gap-4">
      <p className="text-foreground font-bold text-lg md:text-xl">
        Modifica piatto
      </p>
      <DishForm
        initialData={dish}
        dishCategories={dishCategories}
        ingredients={ingredients}
      />
    </div>
  );
}
