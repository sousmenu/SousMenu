import { Dish } from "@/types/models";

interface DishCard {
  dish: Dish;
}

export default function DishCard({ dish }: DishCard) {
  return (
    <div className="p-4">
      <p className="font-semibold text-lg">{dish.name}</p>
      <div className="flex flex-col gap-1">
        {dish.description && (
          <p className="text-foreground/70">{dish.description}</p>
        )}
        <p>
          {dish.prices
            .map(
              (price) => `${price.label && `${price.label}: `}${price.value}€`,
            )
            .join(" · ")}
        </p>
      </div>
    </div>
  );
}
