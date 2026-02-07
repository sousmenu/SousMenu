import { ObjectId } from "mongodb";

export type MenuDocument = {
  _id?: ObjectId;
  name: string;
  products: ObjectId[];
  status: boolean;
  restaurantId: ObjectId;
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
