import { ObjectId } from "mongodb";

export type Ingredient = {
  _id: string;
  name: string;
  category: string;
  allergens: number[];
  status: boolean;
  restaurantId: string;
  createdAt: Date;
  updatedAt?: Date;
};

export type Price = {
  label: string;
  value: number;
};

export type Dish = {
  _id: string;
  name: string;
  ingredients: string[];
  prices: Price[];
  category: string;
  description: string;
  status: boolean;
  restaurantId: string | ObjectId;
  type: "dish";
  createdAt: Date;
  updatedAt?: Date;
};

export type Drink = {
  _id: string;
  name: string;
  prices: Price[];
  category: string;
  description: string;
  status: boolean;
  restaurantId: string | ObjectId;
  type: "drink";
  createdAt: Date;
  updatedAt?: Date;
};

export type Product = Dish | Drink | Service | Extra;

export type Menu = {
  _id: string;
  name: string;
  products: string[];
  status: boolean;
  restaurantId: string;
  createdAt: Date;
  updatedAt?: Date;
};

export type MenuDetailed = Omit<Menu, "products"> & {
  products: Product[];
  ingredients: Ingredient[];
};

export type Restaurant = {
  _id: string;
  name: string;
  description: string;
  slug: string;
  address: string;
  allowedUsers: string[];
  createdAt: Date;
  updatedAt?: Date;
};

export type Service = {
  _id: string;
  restaurantId: string;
  name: string;
  description?: string;
  price: number;
  status: boolean;
  type: "service";
  createdAt: Date;
  updatedAt?: Date;
};

export type Extra = {
  _id: string;
  restaurantId: string | ObjectId;
  name: string;
  description?: string;
  price: number;
  status: boolean;
  type: "extra";
  createdAt: Date;
  updatedAt?: Date;
};

export type CategoryType = "dish" | "drink" | "ingredient";
export type Category = {
  _id: string;
  restaurantId: string;
  name: string;
  description?: string;
  type: CategoryType;
  createdAt: Date;
  updatedAt?: Date;
};
