// Switching language keeps the visitor's section (the URL's #hash), and the language picked is remembered:
// the root sends the visitor back to it (LocaleRedirect.astro).
import { LOCALE_KEY } from "../i18n/locales";

document.addEventListener("click", (e) => {
    const a = (e.target as Element).closest?.<HTMLAnchorElement>("a[data-locale-link]");
    if (!a) return;
    try {
        localStorage.setItem(LOCALE_KEY, a.lang);
    } catch {}
    if (location.hash) a.hash = location.hash;
});
