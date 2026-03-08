"use server";

import { getDatabase } from "@/lib/mongodb";
import { RestaurantAnalyticsDocument } from "@/types/documents";

export async function trackRestaurantView(slug: string, userAgent: string) {
  if (process.env.NODE_ENV === "development") return;

  // Bot protection
  if (/bot|spider|crawl|lighthouse|slurp/i.test(userAgent.toLowerCase()))
    return;

  const now = new Date();
  const month = now.toISOString().slice(0, 7);
  const day = now.getDate().toString().padStart(2, "0");

  try {
    const db = await getDatabase();

    await db
      .collection<RestaurantAnalyticsDocument>("restaurant_analytics")
      .updateOne(
        { slug, month },
        {
          $inc: {
            totalViews: 1,
            [`daily.${day}`]: 1,
          },
          $set: { lastVisit: now },
        },
        { upsert: true },
      );
  } catch (error) {
    console.error("Analytics Error:", error);
  }
}
