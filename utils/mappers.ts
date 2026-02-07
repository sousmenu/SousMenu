import {
  IngredientDocument,
  MenuDocument,
  RestaurantDocument,
} from "@/types/documents";
import { Ingredient, Menu, Restaurant } from "./types";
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
