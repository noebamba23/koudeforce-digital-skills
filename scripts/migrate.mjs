import { neon } from "@neondatabase/serverless";
import { readFileSync } from "node:fs";
const url = process.env.DATABASE_URL;
if (!url) throw new Error("DATABASE_URL manquant");
const sql = neon(url);
const statements = readFileSync(new URL("./schema.sql", import.meta.url), "utf8")
  .split(/;\s*\n/).map((s) => s.trim()).filter(Boolean);
for (const s of statements) await sql(s);
console.log(`Migration OK (${statements.length} instructions)`);
