import { config } from "dotenv";
import { drizzle } from "drizzle-orm/postgres";

config({ path: [".env.local", ".env"], quiet: true });

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error("DATABASE_URL is required");
}

export const db = drizzle(databaseUrl);
