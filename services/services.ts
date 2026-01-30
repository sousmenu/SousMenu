import { getDatabase } from "@/lib/mongodb";
import { Service } from "@/utils/types";
import { ObjectId } from "mongodb";

export async function fetchServices(restaurantId: string): Promise<Service[]> {
  if (!ObjectId.isValid(restaurantId)) return [];

  const db = await getDatabase();
  const services = await db
    .collection<Service>("products")
    .find({
      restaurantId: new ObjectId(restaurantId),
      type: "service",
    })
    .toArray();

  return services.map((doc: Service) => ({
    ...doc,
    _id: doc._id.toString(),
    restaurantId: doc.restaurantId.toString(),
  }));
}

export async function fetchServiceById(
  id: string,
  restaurantId: string,
): Promise<Service | null> {
  if (!ObjectId.isValid(restaurantId)) return null;

  const db = await getDatabase();
  const service = await db.collection("products").findOne({
    _id: new ObjectId(id),
    restaurantId: new ObjectId(restaurantId),
    type: "service",
  });

  if (!service) return null;

  return {
    ...service,
    _id: service._id.toString(),
    restaurantId: service.restaurantId.toString(),
  } as Service;
}
