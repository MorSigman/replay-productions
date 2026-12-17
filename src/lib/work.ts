import { u } from "./url";
import work from "../data/work.json";
import meta from "../data/vimeo-meta.json";

export type Category = "conferences" | "stage" | "corporate" | "brand" | "social";

export interface WorkItem {
  id: string;
  title: string;
  short: string;
  category: Category;
  categoryLabel: string;
  year: number;
  featured: boolean;
  duration: number;
  uploaded: string | null;
  vertical: boolean;
}

const vimeoMeta = meta as Record<string, { duration: number; uploaded: string | null; vertical: boolean }>;
const labels = new Map(work.categories.map((c) => [c.key, c.label]));

export const categories = work.categories as { key: Category; label: string }[];

export const items: WorkItem[] = work.items
  .filter((i) => vimeoMeta[i.id]) // only items whose media was fetched
  .map((i) => ({
    id: i.id,
    title: i.title,
    short: (i as { short?: string }).short ?? i.title,
    category: i.category as Category,
    categoryLabel: labels.get(i.category) ?? "",
    year: i.year,
    featured: Boolean((i as { featured?: boolean }).featured),
    duration: vimeoMeta[i.id].duration,
    uploaded: vimeoMeta[i.id].uploaded,
    vertical: vimeoMeta[i.id].vertical,
  }));

const byId = new Map(items.map((i) => [i.id, i]));
export const multiview = work.multiview.map((id) => byId.get(id)).filter(Boolean) as WorkItem[];

/** "2:12" / "1:04:10" */
export function formatDuration(sec: number): string {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = String(sec % 60).padStart(2, "0");
  return h ? `${h}:${String(m).padStart(2, "0")}:${s}` : `${m}:${s}`;
}

/** ISO-8601 duration for schema.org */
export const isoDuration = (sec: number) => `PT${Math.floor(sec / 60)}M${sec % 60}S`;

export const img = (id: string, w: 480 | 960 | 1600) => u(`/media/work/${id}-${w}.webp`);
export const srcset = (id: string) => `${img(id, 480)} 480w, ${img(id, 960)} 960w, ${img(id, 1600)} 1600w`;
