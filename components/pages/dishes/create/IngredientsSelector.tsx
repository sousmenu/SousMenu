import { DUMMY_INGREDIENTS } from "@/utils/constants";
import { Ingredient } from "@/utils/types";

type IngredientsSelectorProps = {
  value?: string[];
  onChange: (ingredients: string[]) => void;
};

export function IngredientsSelector({
  value = [],
  onChange,
}: IngredientsSelectorProps) {
  const handleToggle = (ingredient: Ingredient) => {
    const isSelected = value.some((a) => a === ingredient.id);

    if (isSelected) {
      onChange(value.filter((a) => a !== ingredient.id));
    } else {
      onChange([...value, ingredient.id]);
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <p className="text-sm">Ingredienti</p>
      <div className="flex gap-2 flex-wrap">
        {DUMMY_INGREDIENTS.map((ingredient) => {
          const isActive = value.some((a) => a === ingredient.id);
          const index = value.findIndex((a) => a === ingredient.id);

          return (
            <div
              key={ingredient.id}
              onClick={() => handleToggle(ingredient)}
              className={`relative rounded-xl border cursor-pointer transition-colors ${
                isActive
                  ? "border-primary bg-primary/20"
                  : "border-default bg-content2"
              }`}
            >
              <p className="p-2 text-sm">{ingredient.name}</p>
              {isActive && (
                <div className="absolute w-4 h-4 rounded-full right-[-4] top-[-4] bg-primary text-background text-xs flex justify-center items-center">
                  <p>{index + 1}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
