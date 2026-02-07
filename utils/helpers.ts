import { Category, Ingredient, Product } from "../types/models";

export function createIngredientsMap(ingredients: Ingredient[]) {
  const ingredientsMap: Record<string, Ingredient> = {};
  ingredients.forEach((ing) => {
    ingredientsMap[ing._id] = ing;
  });

  return ingredientsMap;
}

export function createProductsMap(products: Product[]) {
  const productsMap: Record<string, Product> = {};
  products.forEach((product) => {
    productsMap[product._id] = product;
  });

  return productsMap;
}

export function createCategoriesMap(categories: Category[]) {
  const categoriesMap: Record<string, Category> = {};
  categories.forEach((category) => {
    categoriesMap[category._id] = category;
  });

  return categoriesMap;
}

export function slugify(name: string) {
  return name
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9\-]/g, "");
}
