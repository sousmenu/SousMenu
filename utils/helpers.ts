import { Dish, Ingredient } from "./types";

export function createIngredientsMap(ingredients: Ingredient[]) {
  const ingredientsMap: Record<string, Ingredient> = {};
  ingredients.forEach((ing) => {
    ingredientsMap[ing._id] = ing;
  });

  return ingredientsMap;
}

export function createDishesMap(dishes: Dish[]) {
  const dishesMap: Record<string, Dish> = {};
  dishes.forEach((dish) => {
    dishesMap[dish._id] = dish;
  });

  return dishesMap;
}
