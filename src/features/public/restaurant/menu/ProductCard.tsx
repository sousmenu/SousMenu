import AllergenChip from "@/features/public/restaurant/menu/AllergenChip";
import { Product } from "@/types/models";
import { ALLERGENS } from "@/utils/constants";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="flex flex-col gap-1 py-4">
      <div>
        <p className="font-medium">{product.name}</p>
        {product.description && (
          <p className="text-default-600 text-sm">{product.description}</p>
        )}
      </div>
      <div className="flex flex-col gap-1 mt-2">
        {product.prices.map((price) => (
          <p key={price.label} className="text-sm">
            {price.label && `${price.label}: `}
            <span className="font-medium">{price.value.toFixed(2)}€</span>
          </p>
        ))}
      </div>
      {product.type == "dish" && product.allergens.length > 0 && (
        <div className="flex items-center gap-2 mt-2 flex-wrap">
          {product.allergens.map((allergen) => (
            <AllergenChip key={allergen} allergen={ALLERGENS[allergen]} />
          ))}
        </div>
      )}
    </div>
  );
}
