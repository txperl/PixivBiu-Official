// Numbers and times in the page's language. Relative times use date-fns, as PixivBiu does
// (frontend/src/lib/format.ts), measured from a fixed moment so the build is reproducible.
import { formatDistanceStrict } from "date-fns";
import { ja, zhCN, zhTW } from "date-fns/locale";
import type { Locale } from "./locales";

const DATE_LOCALES = { en: undefined, "zh-CN": zhCN, "zh-TW": zhTW, ja } as const;
const NOW = new Date(2026, 0, 1, 12);

export const ago = (minutes: number, locale: Locale) =>
    formatDistanceStrict(new Date(NOW.getTime() - minutes * 60_000), NOW, {
        addSuffix: true,
        locale: DATE_LOCALES[locale],
    });

export const number = (n: number, locale: Locale) => new Intl.NumberFormat(locale).format(n);
