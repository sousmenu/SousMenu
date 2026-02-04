import { Dish, Category, Ingredient } from "./types";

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

export function createDishCategoriesMap(dishCategories: Category[]) {
  const dishCategoriesMap: Record<string, Category> = {};
  dishCategories.forEach((dishCategory) => {
    dishCategoriesMap[dishCategory._id] = dishCategory;
  });

  return dishCategoriesMap;
}

export function createIngredientCategoriesMap(
  ingredientCategories: Category[],
) {
  const ingredientCategoriesMap: Record<string, Category> = {};
  ingredientCategories.forEach((ingredientCategory) => {
    ingredientCategoriesMap[ingredientCategory._id] = ingredientCategory;
  });

  return ingredientCategoriesMap;
}

export function createDrinkCategoriesMap(drinkCategories: Category[]) {
  const drinkCategoriesMap: Record<string, Category> = {};
  drinkCategories.forEach((drinkCategory) => {
    drinkCategoriesMap[drinkCategory._id] = drinkCategory;
  });

  return drinkCategoriesMap;
}
