import {
  CategoryDocument,
  DishDocument,
  DrinkDocument,
  ExtraDocument,
  IngredientDocument,
  MenuDocument,
  ProductDocument,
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
  MenuDetailed,
  Product,
  Restaurant,
  Service,
} from "../types/models";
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
  menu: Omit<Menu, "_id" | "restaurantId" | "createdAt" | "updatedAt">,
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
  menu: Omit<Menu, "_id" | "restaurantId" | "createdAt" | "updatedAt">,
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

export function mapMenuDetailedDocumentToModel(
  menuDoc: MenuDocument,
  productDocs: ProductDocument[],
): MenuDetailed {
  return {
    ...mapMenuDocumentToModel(menuDoc),
    products: productDocs.map(mapProductDocumentToModel),
  };
}

export function mapProductDocumentToModel(doc: ProductDocument): Product {
  const base = {
    ...doc,
    _id: doc._id.toString(),
    restaurantId: doc.restaurantId.toString(),
  };

  switch (doc.type) {
    case "dish":
      return {
        ...base,
        ingredients: doc.ingredients?.map((id) => id.toString()) || [],
      } as Dish;

    case "drink":
      return {
        ...base,
        prices: doc.prices || [],
      } as Drink;

    case "service":
      return base as Service;

    case "extra":
      return base as Extra;

    default:
      throw new Error("Unknown product type");
  }
}

export function mapProductModelToDocument(
  product: Omit<Product, "_id" | "restaurantId">,
  restaurantId: string,
): ProductDocument {
  return {
    ...product,
    restaurantId: new ObjectId(restaurantId),
    createdAt: new Date(),
  } as ProductDocument;
}

export function mapProductModelToUpdate(
  product: Omit<Product, "_id" | "restaurantId">,
) {
  return {
    ...product,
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
  dish: Omit<Dish, "_id" | "restaurantId" | "type" | "createdAt" | "updatedAt">,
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
  dish: Omit<Dish, "_id" | "restaurantId" | "type" | "createdAt" | "updatedAt">,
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
  drink: Omit<
    Drink,
    "_id" | "restaurantId" | "type" | "createdAt" | "updatedAt"
  >,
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
  drink: Omit<
    Drink,
    "_id" | "restaurantId" | "type" | "createdAt" | "updatedAt"
  >,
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
  extra: Omit<
    Extra,
    "_id" | "restaurantId" | "type" | "createdAt" | "updatedAt"
  >,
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
  extra: Omit<
    Extra,
    "_id" | "restaurantId" | "type" | "createdAt" | "updatedAt"
  >,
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
  service: Omit<
    Service,
    "_id" | "restaurantId" | "type" | "createdAt" | "updatedAt"
  >,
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
  service: Omit<
    Service,
    "_id" | "restaurantId" | "type" | "createdAt" | "updatedAt"
  >,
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
  ingredient: Omit<
    Ingredient,
    "_id" | "restaurantId" | "createdAt" | "updatedAt"
  >,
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
  ingredient: Omit<
    Ingredient,
    "_id" | "restaurantId" | "createdAt" | "updatedAt"
  >,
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
  category: Omit<Category, "_id" | "restaurantId" | "createdAt" | "updatedAt">,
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
  category: Omit<
    Category,
    "_id" | "restaurantId" | "type" | "updatedAt" | "createdAt"
  >,
): Partial<CategoryDocument> {
  return {
    name: category.name,
    description: category.description,
    updatedAt: new Date(),
  };
}
