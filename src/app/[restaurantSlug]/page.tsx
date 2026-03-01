import MenusView from "@/components/pages/restaurant/MenusView";
import QRFloating from "@/components/pages/restaurant/QRFloating";
import { fetchOrderedMenus } from "@/services/menus/menus";
import { fetchRestaurantBySlug } from "@/services/restaurants/restaurants";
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

  const menus = await fetchOrderedMenus(restaurant._id, { status: true });

  return (
    <div className="bg-content2 lg:pt-8">
      <MenusView restaurant={restaurant} menus={menus} />
      <QRFloating restaurantSlug={restaurant.slug}/>
    </div>
  );
}
