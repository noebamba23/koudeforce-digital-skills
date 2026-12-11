import { query } from "./db";

export type TrackRow = {
  id: number; slug: string; title: string; category: string; emoji: string; level: string;
  summary: string; description: string; lesson_count: number; total_min: number; done_count: number; enrolled: boolean;
};

/** Parcours avec totaux et, si userId fourni, la progression de l'utilisateur. */
export async function listTracks(userId?: string, slug?: string): Promise<TrackRow[]> {
  return query<TrackRow>(
    `SELECT t.id,t.slug,t.title,t.category,t.emoji,t.level,t.summary,t.description,
       (SELECT count(*)::int FROM lessons l WHERE l.track_id=t.id) AS lesson_count,
       (SELECT coalesce(sum(duration_min),0)::int FROM lessons l WHERE l.track_id=t.id) AS total_min,
       (SELECT count(*)::int FROM lesson_progress p JOIN lessons l ON l.id=p.lesson_id WHERE l.track_id=t.id AND p.user_id=$1) AS done_count,
       EXISTS (SELECT 1 FROM enrollments e WHERE e.track_id=t.id AND e.user_id=$1) AS enrolled
     FROM tracks t WHERE ($2::text IS NULL OR t.slug=$2) ORDER BY t.position`,
    [userId ?? null, slug ?? null]);
}

export type LessonRow = { id: number; position: number; title: string; summary: string; content: string; duration_min: number; done: boolean };

export async function listLessons(trackId: number, userId?: string): Promise<LessonRow[]> {
  return query<LessonRow>(
    `SELECT l.id,l.position,l.title,l.summary,l.content,l.duration_min,
       EXISTS (SELECT 1 FROM lesson_progress p WHERE p.lesson_id=l.id AND p.user_id=$2) AS done
     FROM lessons l WHERE l.track_id=$1 ORDER BY l.position`, [trackId, userId ?? null]);
}
