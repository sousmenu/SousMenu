import { Dish, DishCategory, Ingredient } from "./types";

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

export function createDishCategoriesMap(dishCategories: DishCategory[]) {
  const dishCategoriesMap: Record<string, DishCategory> = {};
  dishCategories.forEach((dishCategory) => {
    dishCategoriesMap[dishCategory._id] = dishCategory;
  });

  return dishCategoriesMap;
}
