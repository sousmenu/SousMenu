import { auth } from "@/lib/auth";
import { getDatabase } from "@/lib/mongodb";
import { ObjectId } from "mongodb";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export async function canAccessRestaurant(restaurantId: string) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session || !ObjectId.isValid(restaurantId)) return null;

  if (session.user.role === "admin") return session.user;

  const db = await getDatabase();
  const restaurant = await db.collection("restaurants").findOne({
    _id: new ObjectId(restaurantId),
    allowedUsers: new ObjectId(session.user.id),
  });

  return restaurant ? session.user : null;
}

export async function ensureRestaurantAccess(restaurantId: string) {
  const user = await canAccessRestaurant(restaurantId);

  if (!user) {
    // Determine if the failure is due to missing authentication or insufficient permissions
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) redirect("/login");

    // If authenticated, the user is explicitly forbidden from accessing this specific resource
    throw new Error("Accesso negato al ristorante selezionato.");
  }

  return user;
}
