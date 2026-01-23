import {
  DISH_CATEGORIES,
  DUMMY_DISHES,
  DUMMY_INGREDIENTS,
} from "@/utils/constants";
import { Dish } from "@/utils/types";

type DishesSelectorProps = {
  value?: string[];
  onChange: (dishes: string[]) => void;
};

export function DishesSelector({ value = [], onChange }: DishesSelectorProps) {
  const groupedDishes: { [key: string]: Dish[] } = DUMMY_DISHES.reduce(
    (acc, dish) => {
      const category = dish.category;

      if (!acc[category]) {
        acc[category] = [];
      }
      acc[category].push(dish);
      return acc;
    },
    {} as { [key: string]: Dish[] },
  );

  const handleToggle = (dish: Dish) => {
    const isSelected = value.some((d) => d === dish.id);

    if (isSelected) {
      onChange(value.filter((d) => d !== dish.id));
    } else {
      onChange([...value, dish.id]);
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <p className="text-sm">Piatti</p>
      <div className="flex flex-col gap-4">
        {DISH_CATEGORIES.map((category) => {
          const dishesInCategory = groupedDishes[category.code] || [];

          if (dishesInCategory.length === 0) return null;

          return (
            <div key={category.code} className="flex flex-col gap-2">
              <p className="text-xs text-foreground/60 font-medium">
                {category.label}
              </p>
              <div className="flex gap-2 flex-wrap">
                {dishesInCategory.map((dish) => {
                  const isActive = value.some((a) => a === dish.id);
                  const index = value.findIndex((a) => a === dish.id);

                  return (
                    <div
                      key={dish.id}
                      onClick={() => handleToggle(dish)}
                      className={`relative rounded-xl border cursor-pointer transition-colors ${
                        isActive
                          ? "border-primary bg-primary/20"
                          : "border-default bg-content2"
                      }`}
                    >
                      <p className="p-2 text-sm">{dish.name}</p>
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
