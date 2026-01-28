import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { nextCookies } from "better-auth/next-js";
import clientPromise from "./mongodb";
import { admin } from "better-auth/plugins";
import { localization } from "better-auth-localization";

const client = await clientPromise;
const db = client.db("sousmenu");

export const auth = betterAuth({
  database: mongodbAdapter(db, { client }),
  emailAndPassword: {
    enabled: true,
  },
  plugins: [nextCookies(), admin(), localization({ defaultLocale: "it-IT" })],
});
