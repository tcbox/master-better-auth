import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { db } from "@/drizzle/db"; // Step 1 lo create chesina db
import { MAX_AGE_5_MIN } from "@/config/envType";

export const auth = betterAuth({
  emailAndPassword: {
    enabled: true,
  },
  session: {
    cookieCache: {
      enabled: true,
      maxAge: MAX_AGE_5_MIN,
    },
  },

  database: drizzleAdapter(db, {
    provider: "pg", // PostgreSQL
}),
});
