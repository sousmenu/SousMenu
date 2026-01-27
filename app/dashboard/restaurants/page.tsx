import Header from "@/components/pages/dashboard/restaurants/Header";
import RestaurantsView from "@/components/pages/dashboard/restaurants/RestaurantsView";

export default function Restaurants() {
  return (
    <div className="min-h-screen">
      <Header />
      <div className="flex flex-col gap-4 p-4 bg-content2">
        <p className="text-foreground font-bold text-lg md:text-xl">
          Ristoranti
        </p>
        <RestaurantsView />
      </div>
    </div>
  );
}
