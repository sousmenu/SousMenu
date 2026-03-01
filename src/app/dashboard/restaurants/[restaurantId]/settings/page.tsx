import SettingsView from "@/components/pages/dashboard/restaurants/pages/restaurant/settings/SettingsView";
import { canAccessRestaurant } from "@/features/auth/services";
import { fetchRestaurantById } from "@/services/restaurants/restaurants";
import { redirect } from "next/navigation";

interface SettingsProps {
  params: Promise<{ restaurantId: string }>;
}

export default async function Settings({ params }: SettingsProps) {
  const { restaurantId } = await params;

  const user = await canAccessRestaurant(restaurantId);
  if (!user) redirect("/login");

  const restaurant = await fetchRestaurantById(restaurantId);
  if (!restaurant) redirect("/dashboard/restaurants");

  return (
    <div className="flex flex-col gap-4">
      <p className="text-foreground font-bold text-lg md:text-xl">
        Impostazioni
      </p>
      <SettingsView restaurant={restaurant} />
    </div>
  );
}
