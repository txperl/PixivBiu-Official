// Switching language keeps the visitor where they were on the page. A link inside a [data-keep] element
// (with an id) opens the page with that element where it is on screen now (Base.astro reads it before
// the first paint); the language menus carry the section in view (the URL's #hash).
import { KEEP_KEY } from "../i18n/locales";

document.addEventListener("click", (e) => {
    const a = (e.target as Element).closest?.<HTMLAnchorElement>("a[data-locale-link]");
    if (!a) return;
    const keep = a.closest<HTMLElement>("[data-keep]");
    if (keep) {
        try {
            sessionStorage.setItem(KEEP_KEY, JSON.stringify({ id: keep.id, top: keep.getBoundingClientRect().top }));
        } catch {}
    } else if (location.hash) a.hash = location.hash;
});
