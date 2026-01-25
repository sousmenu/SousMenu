import DishesView from "@/components/pages/dishes/DishesView";
import { fetchDishes } from "@/services/dishes";

export default async function Dishes() {
  const dishes = await fetchDishes();

  return (
    <div className="flex flex-col gap-4">
      <p className="text-foreground font-bold text-lg md:text-xl">Piatti</p>
      <DishesView dishes={dishes} />
    </div>
  );
}
