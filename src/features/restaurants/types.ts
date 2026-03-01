import { ObjectId } from "mongodb";

export type Restaurant = {
  _id: string;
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
  menusOrder: string[];
  allowedUsers: string[];
  createdAt: Date;
  updatedAt?: Date;
};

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
