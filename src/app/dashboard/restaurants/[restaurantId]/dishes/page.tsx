import DishesView from "@/components/pages/dashboard/restaurants/pages/restaurant/dishes/DishesView";
import { canAccessRestaurant } from "@/features/auth/services";
import { fetchCategories } from "@/services/categories/categories";
import { fetchDishes } from "@/services/products/dishes";
import { redirect } from "next/navigation";

interface DishesProps {
  params: Promise<{ restaurantId: string }>;
}

export default async function Dishes({ params }: DishesProps) {
  const { restaurantId } = await params;

  const user = await canAccessRestaurant(restaurantId);
  if (!user) redirect("/login");

  const [dishes, dishCategories] = await Promise.all([
    fetchDishes(restaurantId),
    fetchCategories(restaurantId, "dish"),
  ]);

  return (
    <div className="flex flex-col gap-4">
      <p className="text-foreground font-bold text-lg md:text-xl">Piatti</p>
      <DishesView
        dishes={dishes}
        dishCategories={dishCategories}
        restaurantId={restaurantId}
      />
    </div>
  );
}
