// The site's languages: the same four as PixivBiu, in the same order. English lives at the root;
// the others under their own prefix. Only the root picks a language for the visitor (Base.astro):
// the prefixed pages are what links and search results point at, so they open as linked. `og` is
// the same language as Open Graph spells it.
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

// The language the visitor picked in a language menu, under PixivBiu's own key (Paraglide's), as the
// theme keys are. Only a pick is saved; a first visit to the root resolves it from the browser.
export const LOCALE_KEY = "PARAGLIDE_LOCALE";

// PixivBiu's rule for the browser's languages (resolveFromNavigator in
// frontend/src/i18n/react/locale-provider.tsx): the first of navigator.languages that starts with one
// of these prefixes wins, else English. Traditional-script tags come before the bare "zh".
export const NAVIGATOR_MATCH: readonly (readonly [string, Locale])[] = [
    ["zh-tw", "zh-TW"],
    ["zh-hant", "zh-TW"],
    ["zh-hk", "zh-TW"],
    ["zh-mo", "zh-TW"],
    ["zh", "zh-CN"],
    ["ja", "ja"],
    ["en", "en"],
];

// Where a language switch lands the element it was made from: its id and distance from the top of the
// screen, kept for the next page (scripts/locale-links.ts writes it, Base.astro reads it).
export const KEEP_KEY = "pixivbiu.site.keep";

// The page's locale, read back from <html lang> by the browser scripts.
export const pageLocale = (): Locale => {
    const lang = document.documentElement.lang;
    return LOCALES.find((l) => l.code === lang)?.code ?? "en";
};
