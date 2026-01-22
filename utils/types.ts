export type Ingredient = {
  id: string;
  name: string;
  category: string;
  allergens: string;
  status: "available" | "unavailable";
};
