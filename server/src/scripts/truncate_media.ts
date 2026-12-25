import { db } from "../index.ts";
import { media } from "../db/schema.ts";
import { sql } from "drizzle-orm";

try {
  await db.execute(sql`TRUNCATE TABLE ${media} RESTART IDENTITY`);
  console.log("MEDIA TABLE RESET");
} finally {
  await db.$client.end();
}
