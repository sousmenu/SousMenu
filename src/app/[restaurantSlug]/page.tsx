import MenusView from "@/features/restaurant/components/MenusView";
import QRFloating from "@/features/restaurant/components/QRFloating";
import { fetchOrderedMenus } from "@/services/menus/menus";
import { fetchRestaurantBySlug } from "@/features/restaurants/services";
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
