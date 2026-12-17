import type { LessonDetail } from "../../types/curriculum";

const MODULE_IMPORTERS: Record<string, () => Promise<LessonDetail[]>> = {
  m01: () => import("./modules/m01").then((mod) => mod.MODULE_LESSONS),
  m02: () => import("./modules/m02").then((mod) => mod.MODULE_LESSONS),
  m03: () => import("./modules/m03").then((mod) => mod.MODULE_LESSONS),
  m04: () => import("./modules/m04").then((mod) => mod.MODULE_LESSONS),
  m05: () => import("./modules/m05").then((mod) => mod.MODULE_LESSONS),
  m06: () => import("./modules/m06").then((mod) => mod.MODULE_LESSONS),
  m07: () => import("./modules/m07").then((mod) => mod.MODULE_LESSONS),
  m08: () => import("./modules/m08").then((mod) => mod.MODULE_LESSONS),
  m09: () => import("./modules/m09").then((mod) => mod.MODULE_LESSONS),
  m10: () => import("./modules/m10").then((mod) => mod.MODULE_LESSONS),
  m11: () => import("./modules/m11").then((mod) => mod.MODULE_LESSONS),
  m12: () => import("./modules/m12").then((mod) => mod.MODULE_LESSONS),
  m13: () => import("./modules/m13").then((mod) => mod.MODULE_LESSONS),
  m14: () => import("./modules/m14").then((mod) => mod.MODULE_LESSONS),
  m15: () => import("./modules/m15").then((mod) => mod.MODULE_LESSONS),
  m16: () => import("./modules/m16").then((mod) => mod.MODULE_LESSONS),
  m17: () => import("./modules/m17").then((mod) => mod.MODULE_LESSONS),
  m18: () => import("./modules/m18").then((mod) => mod.MODULE_LESSONS),
  m19: () => import("./modules/m19").then((mod) => mod.MODULE_LESSONS),
  m20: () => import("./modules/m20").then((mod) => mod.MODULE_LESSONS),
  m21: () => import("./modules/m21").then((mod) => mod.MODULE_LESSONS),
  m22: () => import("./modules/m22").then((mod) => mod.MODULE_LESSONS),
  m23: () => import("./modules/m23").then((mod) => mod.MODULE_LESSONS),
  m24: () => import("./modules/m24").then((mod) => mod.MODULE_LESSONS),
  m25: () => import("./modules/m25").then((mod) => mod.MODULE_LESSONS),
  m26: () => import("./modules/m26").then((mod) => mod.MODULE_LESSONS),
};

const moduleCache = new Map<string, LessonDetail[]>();

export async function loadModuleLessons(moduleId: string): Promise<LessonDetail[]> {
  const cached = moduleCache.get(moduleId);
  if (cached) return cached;
  const importer = MODULE_IMPORTERS[moduleId];
  if (!importer) throw new Error(`Unknown curriculum module: ${moduleId}`);
  const lessons = await importer();
  moduleCache.set(moduleId, lessons);
  return lessons;
}

export async function loadLessonDetail(lessonId: string): Promise<LessonDetail | undefined> {
  const moduleId = lessonId.split("-")[0];
  const list = await loadModuleLessons(moduleId);
  return list.find((l) => l.id === lessonId);
}

export async function loadAllLessonDetails(): Promise<LessonDetail[]> {
  const ids = Object.keys(MODULE_IMPORTERS);
  const batches = await Promise.all(ids.map((id) => loadModuleLessons(id)));
  return batches.flat();
}
