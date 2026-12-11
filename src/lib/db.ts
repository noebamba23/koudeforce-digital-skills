import { neon } from "@neondatabase/serverless";
import { Pool } from "pg";

type Row = Record<string, any>;
const url = process.env.DATABASE_URL;

let pool: Pool | undefined;

/** Exécute une requête paramétrée. Neon (HTTP serverless) en production, pg en local. */
export async function query<T extends Row = Row>(text: string, params: unknown[] = []): Promise<T[]> {
  if (!url) throw new Error("DATABASE_URL manquant");
  if (url.includes("neon.tech")) {
    const sql = neon(url);
    return (await sql(text, params)) as T[];
  }
  pool ??= new Pool({ connectionString: url });
  return (await pool.query(text, params)).rows as T[];
}
