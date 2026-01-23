import { DUMMY_DISHES, DUMMY_INGREDIENTS } from "@/utils/constants";
import { Dish } from "@/utils/types";

type DishesSelectorProps = {
  value?: string[];
  onChange: (dishes: string[]) => void;
};

export function DishesSelector({ value = [], onChange }: DishesSelectorProps) {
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
      <div className="flex gap-2 flex-wrap">
        {DUMMY_DISHES.map((dish) => {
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
