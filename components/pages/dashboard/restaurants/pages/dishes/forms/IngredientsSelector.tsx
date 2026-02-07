import { Category, Ingredient } from "@/types/models";

type IngredientsSelectorProps = {
  ingredientCategories: Category[];
  ingredients: Ingredient[];
  value?: string[];
  onChange: (ingredients: string[]) => void;
};

export function IngredientsSelector({
  ingredientCategories,
  ingredients,
  value = [],
  onChange,
}: IngredientsSelectorProps) {
  const groupedIngredients: { [key: string]: Ingredient[] } =
    ingredients.reduce(
      (acc, ingredient) => {
        const category = ingredient.category;

        if (!acc[category]) {
          acc[category] = [];
        }
        acc[category].push(ingredient);

        return acc;
      },
      {} as { [key: string]: Ingredient[] },
    );

  const handleToggle = (ingredient: Ingredient) => {
    const isSelected = value.some((a) => a === ingredient._id);

    if (isSelected) {
      onChange(value.filter((a) => a !== ingredient._id));
    } else {
      onChange([...value, ingredient._id]);
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <p className="text-sm">Ingredienti</p>
      <div className="flex flex-col gap-4">
        {ingredientCategories.map((category) => {
          const ingredientsInCategory = groupedIngredients[category._id] || [];

          if (ingredientsInCategory.length === 0) return null;

          return (
            <div key={category._id} className="flex flex-col gap-2">
              <p className="text-xs text-foreground/60 font-medium">
                {category.name}
              </p>
              <div className="flex gap-2 flex-wrap">
                {ingredientsInCategory.map((ingredient) => {
                  const isActive = value.some((a) => a === ingredient._id);
                  const index = value.findIndex((a) => a === ingredient._id);

                  return (
                    <div
                      key={ingredient._id}
                      onClick={() => handleToggle(ingredient)}
                      className={`relative rounded-xl border cursor-pointer transition-colors ${
                        isActive
                          ? "border-primary bg-primary/20"
                          : "border-default bg-content2"
                      }`}
                    >
                      <p className="p-2 text-sm">{ingredient.name}</p>
                      {isActive && (
                        <div className="absolute w-5 h-5 rounded-full -right-2 -top-2 bg-primary text-background text-xs flex justify-center items-center font-semibold">
                          <p>{index + 1}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
