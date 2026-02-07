import { IngredientDocument, MenuDocument } from "@/types/documents";
import { Ingredient, Menu } from "./types";
import { ObjectId } from "mongodb";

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
