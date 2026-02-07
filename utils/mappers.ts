import {
  CategoryDocument,
  DishDocument,
  DrinkDocument,
  ExtraDocument,
  IngredientDocument,
  MenuDocument,
  RestaurantDocument,
  ServiceDocument,
} from "@/types/documents";
import {
  Category,
  CategoryType,
  Dish,
  Drink,
  Extra,
  Ingredient,
  Menu,
  Restaurant,
  Service,
} from "./types";
import { ObjectId } from "mongodb";

export function mapRestaurantDocumentToModel(
  doc: RestaurantDocument,
): Restaurant {
  return {
    _id: doc._id!.toString(),
    name: doc.name,
    description: doc.description,
    slug: doc.slug,
    address: doc.address,
    allowedUsers: doc.allowedUsers,
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt,
  };
}

export function mapRestaurantModelToDocument(
  restaurant: Omit<
    Restaurant,
    "_id" | "allowedUsers" | "createdAt" | "updatedAt" | "slug"
  >,
  slug: string,
  userId: string,
): RestaurantDocument {
  const now = new Date();

  return {
    name: restaurant.name,
    description: restaurant.description,
    address: restaurant.address,
    slug,
    allowedUsers: [userId],
    createdAt: now,
    updatedAt: now,
  };
}

export function mapMenuDocumentToModel(doc: MenuDocument): Menu {
  return {
    _id: doc._id!.toString(),
    name: doc.name,
    products: doc.products.map((p) => p.toString()),
    status: doc.status,
    restaurantId: doc.restaurantId.toString(),
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt,
  };
}

export function mapMenuModelToDocument(
  menu: Omit<Menu, "_id" | "restaurantId">,
  restaurantId: string,
): Omit<MenuDocument, "_id"> {
  return {
    name: menu.name,
    products: menu.products.map((p) => new ObjectId(p)),
    status: menu.status,
    restaurantId: new ObjectId(restaurantId),
    createdAt: new Date(),
  };
}

export function mapMenuModelToUpdate(
  menu: Omit<Menu, "_id" | "restaurantId">,
): Pick<MenuDocument, "name" | "products" | "status"> & {
  updatedAt: Date;
} {
  return {
    name: menu.name,
    products: menu.products.map((p) => new ObjectId(p)),
    status: menu.status,
    updatedAt: new Date(),
  };
}

export function mapDishDocumentToModel(doc: DishDocument): Dish {
  return {
    _id: doc._id.toString(),
    restaurantId: doc.restaurantId.toString(),
    name: doc.name,
    ingredients: doc.ingredients.map((id) => id.toString()),
    prices: doc.prices.map((p) => ({ label: p.label, value: p.value })),
    category: doc.category,
    description: doc.description,
    status: doc.status,
    type: doc.type,
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt,
  };
}

export function mapDishModelToDocument(
  dish: Omit<Dish, "_id" | "restaurantId" | "type">,
  restaurantId: string,
): DishDocument {
  return {
    _id: new ObjectId(),
    restaurantId: new ObjectId(restaurantId),
    name: dish.name,
    ingredients: dish.ingredients.map((id) => new ObjectId(id)),
    prices: dish.prices.map((p) => ({
      label: p.label,
      value: Number(p.value),
    })),
    category: dish.category,
    description: dish.description,
    status: dish.status,
    type: "dish",
    createdAt: new Date(),
  };
}

export function mapDishModelToUpdate(
  dish: Omit<Dish, "_id" | "restaurantId" | "type">,
): Partial<DishDocument> {
  return {
    name: dish.name,
    ingredients: dish.ingredients.map((id) => new ObjectId(id)),
    prices: dish.prices.map((p) => ({
      label: p.label,
      value: Number(p.value),
    })),
    category: dish.category,
    description: dish.description,
    status: dish.status,
    updatedAt: new Date(),
  };
}

export function mapDrinkDocumentToModel(doc: DrinkDocument): Drink {
  return {
    _id: doc._id.toString(),
    restaurantId: doc.restaurantId.toString(),
    name: doc.name,
    prices: doc.prices.map((p) => ({ label: p.label, value: p.value })),
    category: doc.category,
    description: doc.description,
    status: doc.status,
    type: doc.type,
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt,
  };
}

export function mapDrinkModelToDocument(
  drink: Omit<Drink, "_id" | "restaurantId" | "type">,
  restaurantId: string,
): DrinkDocument {
  return {
    _id: new ObjectId(),
    restaurantId: new ObjectId(restaurantId),
    name: drink.name,
    prices: drink.prices.map((p) => ({
      label: p.label,
      value: Number(p.value),
    })),
    category: drink.category,
    description: drink.description,
    status: drink.status,
    type: "drink",
    createdAt: new Date(),
  };
}

export function mapDrinkModelToUpdate(
  drink: Omit<Drink, "_id" | "restaurantId" | "type">,
): Partial<DrinkDocument> {
  return {
    name: drink.name,
    prices: drink.prices.map((p) => ({
      label: p.label,
      value: Number(p.value),
    })),
    category: drink.category,
    description: drink.description,
    status: drink.status,
    updatedAt: new Date(),
  };
}

export function mapExtraDocumentToModel(doc: ExtraDocument): Extra {
  return {
    _id: doc._id.toString(),
    restaurantId: doc.restaurantId.toString(),
    name: doc.name,
    description: doc.description,
    price: doc.price,
    status: doc.status,
    type: doc.type,
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt,
  };
}

export function mapExtraModelToDocument(
  extra: Omit<Extra, "_id" | "restaurantId" | "type">,
  restaurantId: string,
): ExtraDocument {
  return {
    _id: new ObjectId(),
    restaurantId: new ObjectId(restaurantId),
    name: extra.name,
    description: extra.description,
    price: Number(extra.price),
    status: extra.status,
    type: "extra",
    createdAt: new Date(),
  };
}

export function mapExtraModelToUpdate(
  extra: Omit<Extra, "_id" | "restaurantId" | "type">,
): Partial<ExtraDocument> {
  return {
    name: extra.name,
    description: extra.description,
    price: Number(extra.price),
    status: extra.status,
    updatedAt: new Date(),
  };
}

export function mapServiceDocumentToModel(doc: ServiceDocument): Service {
  return {
    _id: doc._id.toString(),
    restaurantId: doc.restaurantId.toString(),
    name: doc.name,
    description: doc.description,
    price: doc.price,
    status: doc.status,
    type: doc.type,
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt,
  };
}

export function mapServiceModelToDocument(
  service: Omit<Service, "_id" | "restaurantId" | "type">,
  restaurantId: string,
): ServiceDocument {
  return {
    _id: new ObjectId(),
    restaurantId: new ObjectId(restaurantId),
    name: service.name,
    description: service.description,
    price: Number(service.price),
    status: service.status,
    type: "service",
    createdAt: new Date(),
  };
}

export function mapServiceModelToUpdate(
  service: Omit<Service, "_id" | "restaurantId" | "type">,
): Partial<ServiceDocument> {
  return {
    name: service.name,
    description: service.description,
    price: Number(service.price),
    status: service.status,
    updatedAt: new Date(),
  };
}

export function mapIngredientDocumentToModel(
  doc: IngredientDocument,
): Ingredient {
  return {
    _id: doc._id!.toString(),
    name: doc.name,
    category: doc.category.toString(),
    allergens: doc.allergens,
    status: doc.status,
    restaurantId: doc.restaurantId.toString(),
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt,
  };
}

export function mapIngredientModelToDocument(
  ingredient: Omit<Ingredient, "_id" | "restaurantId">,
  restaurantId: string,
): IngredientDocument {
  return {
    name: ingredient.name,
    category: new ObjectId(ingredient.category),
    allergens: ingredient.allergens,
    status: ingredient.status,
    restaurantId: new ObjectId(restaurantId),
    createdAt: new Date(),
  };
}

export function mapIngredientModelToUpdate(
  ingredient: Omit<Ingredient, "_id" | "restaurantId">,
): Partial<IngredientDocument> {
  return {
    name: ingredient.name,
    category: new ObjectId(ingredient.category),
    allergens: ingredient.allergens,
    status: ingredient.status,
    updatedAt: new Date(),
  };
}

export function mapCategoryDocumentToModel(doc: CategoryDocument): Category {
  return {
    _id: doc._id.toString(),
    restaurantId: doc.restaurantId.toString(),
    name: doc.name,
    description: doc.description,
    type: doc.type,
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt,
  };
}

export function mapCategoryModelToDocument(
  category: Omit<Category, "_id" | "restaurantId">,
  restaurantId: string,
  type: CategoryType,
): CategoryDocument {
  return {
    _id: new ObjectId(),
    restaurantId: new ObjectId(restaurantId),
    name: category.name,
    description: category.description,
    type,
    createdAt: new Date(),
  };
}

export function mapCategoryModelToUpdate(
  category: Omit<Category, "_id" | "restaurantId" | "type">,
): Partial<CategoryDocument> {
  return {
    name: category.name,
    description: category.description,
    updatedAt: new Date(),
  };
}
