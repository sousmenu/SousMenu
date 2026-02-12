export type Restaurant = {
  _id: string;
  name: string;
  description: string;
  slug: string;
  address: string;
  menusOrder: string[];
  allowedUsers: string[];
  createdAt: Date;
  updatedAt?: Date;
};

export type Menu = {
  _id: string;
  name: string;
  products: string[];
  categoryOrder: string[];
  status: boolean;
  restaurantId: string;
  createdAt: Date;
  updatedAt?: Date;
};

export type MenuDetailed = Omit<Menu, "products"> & {
  products: Product[];
};

export type Price = {
  label: string;
  value: number;
};

export type Product = Dish | Drink | Service | Extra;

export type Dish = {
  _id: string;
  name: string;
  prices: Price[];
  category: string;
  description: string;
  status: boolean;
  restaurantId: string;
  type: "dish";
  allergens: number[];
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
  restaurantId: string;
  type: "drink";
  createdAt: Date;
  updatedAt?: Date;
};

export type Extra = {
  _id: string;
  restaurantId: string;
  name: string;
  description?: string;
  prices: Price[];
  category: string;
  status: boolean;
  type: "extra";
  createdAt: Date;
  updatedAt?: Date;
};

export type Service = {
  _id: string;
  restaurantId: string;
  name: string;
  description?: string;
  prices: Price[];
  category: string;
  status: boolean;
  type: "service";
  createdAt: Date;
  updatedAt?: Date;
};

export type CategoryType = "dish" | "drink" | "extra" | "service";
export type Category = {
  _id: string;
  restaurantId: string;
  name: string;
  description?: string;
  type: CategoryType;
  createdAt: Date;
  updatedAt?: Date;
};
