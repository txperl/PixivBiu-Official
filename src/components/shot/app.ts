import { formatDistance } from "date-fns";
import { ja, zhCN, zhTW } from "date-fns/locale";
import type { Locale } from "../../i18n/locales";
import { m } from "../../paraglide/messages.js";

// PixivBiu's own formatting (frontend/src/lib/format.ts), so the screenshot counts as the App does.
export function formatCount(n: number): string {
    if (n >= 10000) return `${(n / 10000).toFixed(1).replace(/\.0$/, "")}w`;
    if (n >= 1000) return `${(n / 1000).toFixed(1).replace(/\.0$/, "")}k`;
    return String(n);
}

export const hueFromId = (id: number): number => (((id * 47) % 360) + 360) % 360;

export function formatBytes(n: number): string {
    if (n < 1024) return `${n} B`;
    const units = ["KB", "MB", "GB", "TB"];
    let v = n / 1024;
    let i = 0;
    while (v >= 1024 && i < units.length - 1) {
        v /= 1024;
        i++;
    }
    return `${v.toFixed(v >= 100 ? 0 : 1)} ${units[i]}`;
}

// Ids for SVG masks: unique in the page, however many times a part is drawn. Astro runs a
// component's frontmatter on each render, so the count lives here.
let seq = 0;
export const uid = (prefix: string): string => `${prefix}-${++seq}`;

// "5 minutes ago", as the App words it (formatDistanceToNow), from the site's fixed moment.

const DATE_LOCALES = { en: undefined, "zh-CN": zhCN, "zh-TW": zhTW, ja } as const;
const NOW = new Date(2026, 0, 1, 20);
export const ago = (minutes: number, locale: Locale): string =>
    formatDistance(new Date(NOW.getTime() - minutes * 60_000), NOW, { addSuffix: true, locale: DATE_LOCALES[locale] });

// "in 7 h": when a scheduled task runs next (features/schedules/schedule-text.ts untilText).
export const until = (minutes: number, locale: Locale): string =>
    minutes < 60
        ? m.schedules_in_minutes({ count: minutes }, { locale })
        : m.schedules_in_hours({ count: Math.round(minutes / 60) }, { locale });
