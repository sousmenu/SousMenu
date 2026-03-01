import { DrinkForm } from "@/components/pages/dashboard/restaurants/pages/restaurant/drinks/forms/DrinkForm";
import { canAccessRestaurant } from "@/features/auth/services";
import { fetchCategories } from "@/services/categories/categories";
import { fetchDrinkById } from "@/services/products/drinks";
import { notFound, redirect } from "next/navigation";

interface DrinkEditProps {
  params: Promise<{ restaurantId: string; drinkId: string }>;
}

export default async function DrinkEdit({ params }: DrinkEditProps) {
  const { restaurantId, drinkId } = await params;

  const user = await canAccessRestaurant(restaurantId);
  if (!user) redirect("/login");

  const [drink, drinkCategories] = await Promise.all([
    fetchDrinkById(drinkId, restaurantId),
    fetchCategories(restaurantId, "drink"),
  ]);
  if (!drink) {
    notFound();
  }

  return (
    <div className="flex flex-col gap-4">
      <p className="text-foreground font-bold text-lg md:text-xl">
        Modifica bevanda
      </p>
      <DrinkForm
        initialData={drink}
        drinkCategories={drinkCategories}
        restaurantId={restaurantId}
      />
    </div>
  );
}
