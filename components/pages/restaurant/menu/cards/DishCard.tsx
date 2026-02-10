import { Dish } from "@/types/models";

interface DishCard {
  dish: Dish;
}

export default function DishCard({ dish }: DishCard) {
  return (
    <div className="flex flex-col gap-1 py-4">
      <div>
        <p className="font-semibold">{dish.name}</p>
        {dish.description && (
          <p className="text-foreground/70 text-sm">{dish.description}</p>
        )}
      </div>
      <div className="flex flex-col gap-1 mt-2">
        {dish.prices.map((price) => (
          <p key={price.label} className="text-sm">
            {price.label && `${price.label}: `}
            {price.value.toFixed(2)}€
          </p>
        ))}
      </div>
    </div>
  );
}
