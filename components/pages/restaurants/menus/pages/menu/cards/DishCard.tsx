import { Dish, Ingredient } from "@/types/models";

interface DishCard {
  dish: Dish;
  ingredientsMap: Record<string, Ingredient>;
}

export default function DishCard({ dish, ingredientsMap }: DishCard) {
  return (
    <div className="p-4">
      <p className="font-semibold text-lg">{dish.name}</p>
      <div className="flex flex-col gap-1">
        {dish.description && (
          <p className="text-foreground/70">{dish.description}</p>
        )}
        {dish.ingredients && (
          <p className="text-foreground/70">
            {dish.ingredients
              .map((ingredient) => ingredientsMap[ingredient]?.name || "[N.D]")
              .join(", ")}
          </p>
        )}
        <p>
          {dish.prices
            .map(
              (price) => `${price.label && `${price.label}: `}${price.value} €`,
            )
            .join(" · ")}
        </p>
      </div>
    </div>
  );
}
