import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "@/db/schema";

let dbInstance: ReturnType<typeof drizzle<typeof schema>> | null = null;

/**
 * Phase B Cloud Database Connector.
 * Only activates when DATABASE_URL is configured; Phase A runs 100% locally via IndexedDB.
 */
export function getCloudDb() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    return null;
  }

  if (!dbInstance) {
    const client = postgres(connectionString, { prepare: false });
    dbInstance = drizzle(client, { schema });
  }

  return dbInstance;
}

export { schema };
