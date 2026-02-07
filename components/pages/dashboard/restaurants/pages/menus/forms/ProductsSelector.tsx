import { Dish, Category, Product, Drink, Extra, Service } from "@/types/models";

type ProductsSelectorProps = {
  categories: Category[];
  products: Product[];
  value?: string[];
  onChange: (dishes: string[]) => void;
};

export function ProductsSelector({
  categories,
  products,
  value = [],
  onChange,
}: ProductsSelectorProps) {
  const dishes = products.filter(
    (product): product is Dish => product.type === "dish",
  );
  const drinks = products.filter(
    (product): product is Drink => product.type === "drink",
  );
  const extras = products.filter(
    (product): product is Extra => product.type === "extra",
  );
  const services = products.filter(
    (product): product is Service => product.type === "service",
  );

  const dishCategories = categories.filter(
    (category) => category.type == "dish",
  );
  const drinkCategories = categories.filter(
    (category) => category.type == "drink",
  );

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
  const groupedDrinks: { [key: string]: Drink[] } = drinks.reduce(
    (acc, drink) => {
      const category = drink.category;

      if (!acc[category]) {
        acc[category] = [];
      }
      acc[category].push(drink);

      return acc;
    },
    {} as { [key: string]: Drink[] },
  );

  const handleToggle = (product: Product) => {
    const isSelected = value.some((p) => p === product._id);

    if (isSelected) {
      onChange(value.filter((p) => p !== product._id));
    } else {
      onChange([...value, product._id]);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <div>
        <p className="text-sm mb-2">Piatti</p>
        <div className="flex flex-col gap-2">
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
      <div>
        <p className="text-sm mb-2">Bevande</p>
        <div className="flex flex-col gap-2">
          {drinkCategories.map((category) => {
            const drinkInCategory = groupedDrinks[category._id] || [];

            if (drinkInCategory.length === 0) return null;

            return (
              <div key={category._id} className="flex flex-col gap-2">
                <p className="text-xs text-foreground/60 font-medium">
                  {category.name}
                </p>
                <div className="flex gap-2 flex-wrap">
                  {drinkInCategory.map((drink) => {
                    const isActive = value.some((a) => a === drink._id);
                    const index = value.findIndex((a) => a === drink._id);

                    return (
                      <div
                        key={drink._id}
                        onClick={() => handleToggle(drink)}
                        className={`relative rounded-xl border cursor-pointer transition-colors ${
                          isActive
                            ? "border-primary bg-primary/20"
                            : "border-default bg-content2"
                        }`}
                      >
                        <p className="p-2 text-sm">{drink.name}</p>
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
      <div>
        <p className="text-sm mb-2">Supplementi</p>
        <div className="flex gap-2 flex-wrap">
          {extras.map((extra) => {
            const isActive = value.some((a) => a === extra._id);
            const index = value.findIndex((a) => a === extra._id);

            return (
              <div
                key={extra._id}
                onClick={() => handleToggle(extra)}
                className={`relative rounded-xl border cursor-pointer transition-colors ${
                  isActive
                    ? "border-primary bg-primary/20"
                    : "border-default bg-content2"
                }`}
              >
                <p className="p-2 text-sm">{extra.name}</p>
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
      <div>
        <p className="text-sm mb-2">Servizi</p>
        <div className="flex gap-2 flex-wrap">
          {services.map((service) => {
            const isActive = value.some((a) => a === service._id);
            const index = value.findIndex((a) => a === service._id);

            return (
              <div
                key={service._id}
                onClick={() => handleToggle(service)}
                className={`relative rounded-xl border cursor-pointer transition-colors ${
                  isActive
                    ? "border-primary bg-primary/20"
                    : "border-default bg-content2"
                }`}
              >
                <p className="p-2 text-sm">{service.name}</p>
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
    </div>
  );
}
