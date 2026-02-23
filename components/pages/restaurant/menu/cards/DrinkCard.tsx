import { Drink } from "@/types/models";

interface DrinkCardProps {
  drink: Drink;
}

export default function DrinkCard({ drink }: DrinkCardProps) {
  return (
    <div className="flex flex-col gap-1 py-4">
      <div>
        <p className="font-semibold">{drink.name}</p>
        {drink.description && (
          <p className="text-foreground/70 text-sm">{drink.description}</p>
        )}
      </div>
      <div className="flex flex-col gap-1 mt-2">
        {drink.prices.map((price) => (
          <p key={price.label} className="text-sm">
            {price.label && `${price.label}: `}
            <span className="font-medium">{price.value.toFixed(2)}€</span>
          </p>
        ))}
      </div>
    </div>
  );
}
