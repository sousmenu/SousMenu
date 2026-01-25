export type Ingredient = {
  _id: string;
  name: string;
  category: string;
  allergens: string[];
  status: boolean;
};

export type Dish = {
  id: string;
  name: string;
  ingredients: Ingredient[];
  price: number;
  category: string;
  status: "available" | "unavailable";
};

export type Menu = {
  id: string;
  name: string;
  dishes: Dish[];
  status: "available" | "unavailable";
};

export type IngredientCategory = {
  _id: string;
  label: string;
};

export type Allergen = {
  _id: string;
  label: string;
};
