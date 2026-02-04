import MenusView from "@/components/pages/restaurants/menus/MenusView";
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

  const restaurant = await fetchRestaurantBySlug(restaurantSlug);
  if (!restaurant) redirect("/");

  const menus = await fetchMenus(restaurant._id);

  return (
    <div className="flex flex-col gap-4 bg-background p-4 flex-1 md:mt-8 md:rounded-t-2xl md:border md:border-default">
      <MenusView restaurant={restaurant} menus={menus} />
    </div>
  );
}
