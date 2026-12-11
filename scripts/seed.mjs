import { neon } from "@neondatabase/serverless";
import { tracks } from "./catalog.mjs";
const url = process.env.DATABASE_URL;
if (!url) throw new Error("DATABASE_URL manquant");
const sql = neon(url);
let pos = 0;
for (const t of tracks) {
  const [row] = await sql(
    `INSERT INTO tracks (slug,title,category,emoji,level,summary,description,position)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
     ON CONFLICT (slug) DO UPDATE SET title=EXCLUDED.title, category=EXCLUDED.category, emoji=EXCLUDED.emoji,
       level=EXCLUDED.level, summary=EXCLUDED.summary, description=EXCLUDED.description, position=EXCLUDED.position
     RETURNING id`,
    [t.slug, t.title, t.category, t.emoji, t.level, t.summary, t.description, pos++]
  );
  let i = 1;
  for (const l of t.lessons) {
    await sql(
      `INSERT INTO lessons (track_id,position,title,summary,content,duration_min) VALUES ($1,$2,$3,$4,$5,$6)
       ON CONFLICT (track_id,position) DO UPDATE SET title=EXCLUDED.title, summary=EXCLUDED.summary,
         content=EXCLUDED.content, duration_min=EXCLUDED.duration_min`,
      [row.id, i++, l.title, l.summary, l.content, l.duration]
    );
  }
}
console.log(`Seed OK (${tracks.length} parcours)`);
