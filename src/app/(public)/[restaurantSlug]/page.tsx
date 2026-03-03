import QRFloating from "@/features/public/restaurant/QRFloating";
import { fetchOrderedMenus } from "@/services/menus";
import { fetchRestaurantBySlug } from "@/services/restaurants";
import { redirect } from "next/navigation";
import RestaurantView from "@/features/public/restaurant/RestaurantView";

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

  return <RestaurantView restaurant={restaurant} menus={menus} />;
}
