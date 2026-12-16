// The site's languages: the same four as PixivBiu, in the same order. English lives at the root;
// the others under their own prefix. Nothing redirects by browser language: hreflang and the
// language menus point people to their page. `og` is the same language as Open Graph spells it.
export const LOCALES = [
    { code: "en", path: "", name: "English", og: "en_US" },
    { code: "zh-CN", path: "zh-cn", name: "简体中文", og: "zh_CN" },
    { code: "zh-TW", path: "zh-tw", name: "繁體中文", og: "zh_TW" },
    { code: "ja", path: "ja", name: "日本語", og: "ja_JP" },
] as const;

export type Locale = (typeof LOCALES)[number]["code"];

export const localeUrl = (code: Locale): string => {
    const path = LOCALES.find((l) => l.code === code)?.path;
    return path ? `/${path}/` : "/";
};

// Where a language switch lands the element it was made from: its id and distance from the top of the
// screen, kept for the next page (scripts/locale-links.ts writes it, Base.astro reads it).
export const KEEP_KEY = "pixivbiu.site.keep";

// The page's locale, read back from <html lang> by the browser scripts.
export const pageLocale = (): Locale => {
    const lang = document.documentElement.lang;
    return LOCALES.find((l) => l.code === lang)?.code ?? "en";
};
