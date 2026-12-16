// Switching language keeps the visitor where they were on the page. A link inside a [data-keep] element
// (with an id) opens the page with that element where it is on screen now (Base.astro reads it before
// the first paint); the language menus carry the section in view (the URL's #hash). The language picked
// is remembered: the root sends the visitor back to it (Base.astro).
import { KEEP_KEY, LOCALE_KEY } from "../i18n/locales";

document.addEventListener("click", (e) => {
    const a = (e.target as Element).closest?.<HTMLAnchorElement>("a[data-locale-link]");
    if (!a) return;
    try {
        localStorage.setItem(LOCALE_KEY, a.lang);
    } catch {}
    const keep = a.closest<HTMLElement>("[data-keep]");
    if (keep) {
        try {
            sessionStorage.setItem(KEEP_KEY, JSON.stringify({ id: keep.id, top: keep.getBoundingClientRect().top }));
        } catch {}
    } else if (location.hash) a.hash = location.hash;
});
