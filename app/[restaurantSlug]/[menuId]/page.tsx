import MenuView from "@/components/pages/restaurant/menu/MenuView";
import QRFloating from "@/components/pages/restaurant/QRFloating";
import { fetchOrderedCategories } from "@/services/categories/categories";
import { fetchMenuDetailed } from "@/services/menus/menus";
import { fetchRestaurantBySlug } from "@/services/restaurants/restaurants";
import { redirect } from "next/navigation";

interface RestaurantMenuProps {
  params: Promise<{ restaurantSlug: string; menuId: string }>;
}

export default async function RestaurantMenu({ params }: RestaurantMenuProps) {
  const { restaurantSlug, menuId } = await params;

  const restaurant = await fetchRestaurantBySlug(restaurantSlug);
  if (!restaurant) redirect("/");

  const [menu, categories] = await Promise.all([
    fetchMenuDetailed(menuId, restaurant._id),
    fetchOrderedCategories(menuId, restaurant._id),
  ]);
  if (!menu) redirect(`/restaurants/${restaurant.slug}/menus`);

  return (
    <div className="bg-content2 lg:pt-8">
      <MenuView menu={menu} categories={categories} />
      <QRFloating restaurantSlug={restaurant.slug} />
    </div>
  );
}
