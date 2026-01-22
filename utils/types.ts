export type Ingredient = {
  id: string;
  name: string;
  category: string;
  allergens: string;
  status: "available" | "unavailable";
};

export type Dish = {
  id: string;
  name: string;
  ingredients: Ingredient[];
  price: number;
  status: "available" | "unavailable";
};
