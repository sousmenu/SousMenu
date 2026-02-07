import MenusView from "@/components/pages/restaurants/menus/MenusView";
import MenuView from "@/components/pages/restaurants/menus/pages/menu/MenuView";
import { fetchMenuById, fetchMenuDetailed, fetchMenus } from "@/services/menus/menus";
import { fetchRestaurantBySlug } from "@/services/restaurants/restaurants";
import { redirect } from "next/navigation";

interface RestaurantMenuProps {
  params: Promise<{ restaurantSlug: string; menuId: string }>;
}

export default async function RestaurantMenu({ params }: RestaurantMenuProps) {
  const { restaurantSlug, menuId } = await params;

  const restaurant = await fetchRestaurantBySlug(restaurantSlug);
  if (!restaurant) redirect("/");

  const menu = await fetchMenuDetailed(menuId, restaurant._id);
  if (!menu) redirect(`/restaurants/${restaurant.slug}/menus`);

  return (
    <div className="bg-content2 md:pt-8">
      <MenuView restaurant={restaurant} menu={menu} />
    </div>
  );
}
