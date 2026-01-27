import { Dish, DishCategory } from "@/utils/types";

type DishesSelectorProps = {
  dishCategories: DishCategory[];
  dishes: Dish[];
  value?: string[];
  onChange: (dishes: string[]) => void;
};

export function DishesSelector({ dishCategories, dishes, value = [], onChange }: DishesSelectorProps) {
  const groupedDishes: { [key: string]: Dish[] } = dishes.reduce(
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
    const isSelected = value.some((d) => d === dish._id);

    if (isSelected) {
      onChange(value.filter((d) => d !== dish._id));
    } else {
      onChange([...value, dish._id]);
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <p className="text-sm">Piatti</p>
      <div className="flex flex-col gap-4">
        {dishCategories.map((category) => {
          const dishesInCategory = groupedDishes[category._id] || [];

          if (dishesInCategory.length === 0) return null;

          return (
            <div key={category._id} className="flex flex-col gap-2">
              <p className="text-xs text-foreground/60 font-medium">
                {category.name}
              </p>
              <div className="flex gap-2 flex-wrap">
                {dishesInCategory.map((dish) => {
                  const isActive = value.some((a) => a === dish._id);
                  const index = value.findIndex((a) => a === dish._id);

                  return (
                    <div
                      key={dish._id}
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
