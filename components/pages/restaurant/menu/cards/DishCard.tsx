import AllergenChip from "@/components/common/AllergenChip";
import { Dish } from "@/types/models";
import { ALLERGENS } from "@/utils/constants";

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
            <span className="font-medium">{price.value.toFixed(2)}€</span>
          </p>
        ))}
      </div>
      {dish.allergens.length > 0 && (
        <div className="flex items-center gap-2 mt-2 flex-wrap">
          {dish.allergens.map((allergen) => (
            <AllergenChip key={allergen} allergen={ALLERGENS[allergen]} />
          ))}
        </div>
      )}
    </div>
  );
}
