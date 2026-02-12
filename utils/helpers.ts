import { Category, Menu, Product } from "../types/models";

export function createMenusMap(menus: Menu[]) {
  const menusMap: Record<string, Menu> = {};
  menus.forEach((menu) => {
    menusMap[menu._id] = menu;
  });
  return menusMap;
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
