import { betterAuth } from "better-auth";
import { headers } from "next/headers";
import { getDb } from "./db";
import { nextCookies } from "better-auth/next-js";

export const auth = betterAuth({
  database: getDb(),
  emailAndPassword: {
    enabled: true,
  },
  plugins: [nextCookies()],
  secret: process.env.BETTER_AUTH_SECRET,
  baseURL: process.env.BETTER_AUTH_URL ?? "http://localhost:3000",
});

export async function getSession() {
  return auth.api.getSession({ headers: await headers() });
}
