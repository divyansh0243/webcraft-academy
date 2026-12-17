import type { PracticeQuestion } from "../../types/curriculum";

export type QuestionShardId =
  | "qb_web_html"
  | "qb_css_core"
  | "qb_css_layout"
  | "qb_js"
  | "qb_browser_dom"
  | "qb_fullstack_sec";

const SHARD_LOADERS: Record<QuestionShardId, () => Promise<PracticeQuestion[]>> = {
  qb_web_html: () => import("./qb_web_html").then((m) => m.QUESTIONS),
  qb_css_core: () => import("./qb_css_core").then((m) => m.QUESTIONS),
  qb_css_layout: () => import("./qb_css_layout").then((m) => m.QUESTIONS),
  qb_js: () => import("./qb_js").then((m) => m.QUESTIONS),
  qb_browser_dom: () => import("./qb_browser_dom").then((m) => m.QUESTIONS),
  qb_fullstack_sec: () => import("./qb_fullstack_sec").then((m) => m.QUESTIONS),
};

const shardCache = new Map<QuestionShardId, PracticeQuestion[]>();

export async function loadQuestionShard(id: QuestionShardId): Promise<PracticeQuestion[]> {
  const hit = shardCache.get(id);
  if (hit) return hit;
  const qs = await SHARD_LOADERS[id]();
  shardCache.set(id, qs);
  return qs;
}

export async function loadAllQuestions(): Promise<PracticeQuestion[]> {
  const keys = Object.keys(SHARD_LOADERS) as QuestionShardId[];
  const groups = await Promise.all(keys.map((k) => loadQuestionShard(k)));
  return groups.flat();
}
