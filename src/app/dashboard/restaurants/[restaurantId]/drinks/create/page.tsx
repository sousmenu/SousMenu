import { DrinkForm } from "@/components/pages/dashboard/restaurants/pages/restaurant/drinks/forms/DrinkForm";
import { canAccessRestaurant } from "@/features/auth/services";
import { fetchCategories } from "@/services/categories/categories";
import { redirect } from "next/navigation";

interface DrinksCreateProps {
  params: Promise<{ restaurantId: string }>;
}

export default async function DrinksCreate({ params }: DrinksCreateProps) {
  const { restaurantId } = await params;

  const user = await canAccessRestaurant(restaurantId);
  if (!user) redirect("/login");

  const drinkCategories = await fetchCategories(restaurantId, "drink");

  return (
    <div className="flex flex-col gap-4">
      <p className="text-foreground font-bold text-lg md:text-xl">
        Nuova bevanda
      </p>
      <DrinkForm
        drinkCategories={drinkCategories}
        restaurantId={restaurantId}
      />
    </div>
  );
}
