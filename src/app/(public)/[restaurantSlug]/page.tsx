import { fetchOrderedMenus } from "@/services/menus";
import { fetchRestaurantBySlug } from "@/services/restaurants";
import { redirect } from "next/navigation";
import { after } from "next/server";
import { trackRestaurantView } from "@/actions/analytics";
import { headers } from "next/headers";
import RestaurantView from "@/features/public/restaurant/RestaurantView";

interface RestaurantMenusProps {
  params: Promise<{ restaurantSlug: string }>;
}

export default async function RestaurantMenus({
  params,
}: RestaurantMenusProps) {
  const { restaurantSlug } = await params;

  const headerList = await headers();
  const userAgent = headerList.get("user-agent") || "";

  const restaurant = await fetchRestaurantBySlug(restaurantSlug);
  if (!restaurant) redirect("/");

  const menus = await fetchOrderedMenus(restaurant._id, { status: true });

  after(async () => {
    await trackRestaurantView(restaurantSlug, userAgent);
  });

  return <RestaurantView restaurant={restaurant} menus={menus} />;
}
