import postgres from "postgres";
import type { Prospect } from "./types";
let sql: ReturnType<typeof postgres> | undefined;
const db = () => (sql ??= postgres(process.env.DEMO_DATABASE_URL!, { max: 1, idle_timeout: 5, prepare: false }));
export async function getProspect(slug: string): Promise<Prospect | null> {
  const r = await db()`select data from demo_prospects where slug=${slug} and deleted_at is null and expires_at>now()`;
  return (r[0]?.data as Prospect) ?? null;
}
/** One count row per page open: slug + time only. No IP, no user agent, no cookie. */
export const recordOpen = (slug: string) => db()`insert into demo_opens(slug) values (${slug})`;
export const prune = async () => (await db()`delete from demo_prospects where expires_at<now() or deleted_at is not null returning slug`).length;
