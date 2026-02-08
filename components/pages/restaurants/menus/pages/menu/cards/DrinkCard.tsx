import { Drink } from "@/types/models";

interface DrinkCardProps {
  drink: Drink;
}

export default function DrinkCard({ drink }: DrinkCardProps) {
  return (
    <div className="p-4">
      <p className="font-semibold text-lg">{drink.name}</p>
      <div className="flex flex-col gap-1">
        {drink.description && <p className="text-foreground/70">{drink.description}</p>}
        <p>
          {drink.prices
            .map(
              (price) => `${price.label && `${price.label}: `}${price.value} €`,
            )
            .join(" · ")}
        </p>
      </div>
    </div>
  );
}
