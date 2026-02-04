import { getDatabase } from "@/lib/mongodb";
import { fetchMenus } from "@/services/menus";
import { fetchRestaurantBySlug } from "@/services/restaurants";
import { redirect } from "next/navigation";

interface RestaurantMenusProps {
  params: Promise<{ restaurantSlug: string }>;
}

export default async function RestaurantMenus({
  params,
}: RestaurantMenusProps) {
  const { restaurantSlug } = await params;

  const db = await getDatabase();
  const restaurant = await fetchRestaurantBySlug(restaurantSlug);

  if (!restaurant) redirect("/");

  const menus = await fetchMenus(restaurant._id);

  return (
    <div className="flex flex-col gap-4 bg-background p-4">
      <p className="text-foreground font-bold text-lg md:text-xl">
        {restaurant.name}
      </p>
    </div>
  );
}
