import { CategoryType, Price } from "@/types/models";
import { AllergenKey } from "@/utils/constants";
import { ObjectId } from "mongodb";

export type RestaurantDocument = {
  _id?: ObjectId;
  name: string;
  description: string;
  slug: string;
  address: string;
  phoneNumber?: {
    countryCode: string;
    number: string;
  };
  wifi?: {
    name: string;
    password: string;
  };
  menusOrder: ObjectId[];
  allowedUsers: ObjectId[];
  createdAt: Date;
  updatedAt?: Date;
};

export type MenuDocument = {
  _id?: ObjectId;
  name: string;
  products: ObjectId[];
  categoryOrder: ObjectId[];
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
  prices: { label: string; value: number }[];
  category: string;
  status: boolean;
  createdAt: Date;
  updatedAt?: Date;
};

export type DishDocument = {
  _id: ObjectId;
  restaurantId: ObjectId;
  name: string;
  prices: Price[];
  category: string;
  description: string;
  status: boolean;
  allergens: AllergenKey[];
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
  prices: Price[];
  category: string;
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
  prices: Price[];
  category: string;
  status: boolean;
  type: "service";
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

export type RestaurantAnalyticsDocument = {
  _id: ObjectId;
  slug: string;
  month: string;
  totalViews: number;
  daily: {
    [day: string]: number;
  };
  lastVisit: Date;
};
