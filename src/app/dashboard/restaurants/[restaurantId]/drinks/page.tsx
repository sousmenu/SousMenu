import DrinksView from "@/components/pages/dashboard/restaurants/pages/restaurant/drinks/DrinksView";
import { canAccessRestaurant } from "@/features/auth/services";
import { fetchCategories } from "@/services/categories/categories";
import { fetchDrinks } from "@/services/products/drinks";
import { redirect } from "next/navigation";

interface DrinksProps {
  params: Promise<{ restaurantId: string }>;
}

export default async function Drinks({ params }: DrinksProps) {
  const { restaurantId } = await params;

  const user = await canAccessRestaurant(restaurantId);
  if (!user) redirect("/login");

  const [drinks, drinkCategories] = await Promise.all([
    fetchDrinks(restaurantId),
    fetchCategories(restaurantId, "drink"),
  ]);

  return (
    <div className="flex flex-col gap-4">
      <p className="text-foreground font-bold text-lg md:text-xl">Bevande</p>
      <DrinksView
        drinkCategories={drinkCategories}
        drinks={drinks}
        restaurantId={restaurantId}
      />
    </div>
  );
}
