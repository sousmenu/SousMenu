import { CategoryType, Price } from "@/types/models";
import { ObjectId } from "mongodb";

export type RestaurantDocument = {
  _id?: ObjectId;
  name: string;
  description: string;
  slug: string;
  address: string;
  allowedUsers: string[];
  createdAt: Date;
  updatedAt?: Date;
};

export type MenuDocument = {
  _id?: ObjectId;
  name: string;
  products: ObjectId[];
  status: boolean;
  restaurantId: ObjectId;
  createdAt: Date;
  updatedAt?: Date;
};

export type ProductDocument = {
  _id: ObjectId;
  restaurantId: ObjectId;
  type: "dish" | "drink" | "service" | "extra";
  name: string;
  description?: string;
  prices?: { label: string; value: number }[];
  category?: string;
  price?: number;
  status: boolean;
  createdAt: Date;
  updatedAt?: Date;
  ingredients?: ObjectId[];
};

export type DishDocument = {
  _id: ObjectId;
  restaurantId: ObjectId;
  name: string;
  ingredients: ObjectId[];
  prices: Price[];
  category: string;
  description: string;
  status: boolean;
  type: "dish";
  createdAt: Date;
  updatedAt?: Date;
};

export type DrinkDocument = {
  _id: ObjectId;
  restaurantId: ObjectId;
  name: string;
  prices: Price[];
  category: string;
  description: string;
  status: boolean;
  type: "drink";
  createdAt: Date;
  updatedAt?: Date;
};

export type ExtraDocument = {
  _id: ObjectId;
  restaurantId: ObjectId;
  name: string;
  description?: string;
  price: number;
  status: boolean;
  type: "extra";
  createdAt: Date;
  updatedAt?: Date;
};

export type ServiceDocument = {
  _id: ObjectId;
  restaurantId: ObjectId;
  name: string;
  description?: string;
  price: number;
  status: boolean;
  type: "service";
  createdAt: Date;
  updatedAt?: Date;
};

export type IngredientDocument = {
  _id?: ObjectId;
  name: string;
  category: ObjectId;
  allergens: number[];
  status: boolean;
  restaurantId: ObjectId;
  createdAt: Date;
  updatedAt?: Date;
};

export type CategoryDocument = {
  _id: ObjectId;
  restaurantId: ObjectId;
  name: string;
  description?: string;
  type: CategoryType;
  createdAt: Date;
  updatedAt?: Date;
};
