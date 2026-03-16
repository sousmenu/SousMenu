import Header from "@/features/dashboard/restaurants/Header";
import RestaurantsView from "@/features/dashboard/restaurants/RestaurantsView";
import { auth } from "@/lib/auth";
import { fetchRestaurants } from "@/services/restaurants";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export default async function Restaurants() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/login");
  }

  const restaurants = await fetchRestaurants(
    session.user.id,
    session.user.role,
  );

  return (
    <div className="min-h-screen">
      <Header user={session.user} />
      <div className="flex flex-col gap-4 p-4 bg-content2">
        <p className="text-foreground font-medium text-lg md:text-xl">
          Ristoranti
        </p>
        <RestaurantsView restaurants={restaurants} />
      </div>
    </div>
  );
}
