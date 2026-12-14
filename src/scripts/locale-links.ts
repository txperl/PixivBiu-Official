// Switching language keeps the visitor where they were on the page.
document.addEventListener("click", (e) => {
    const a = (e.target as Element).closest?.<HTMLAnchorElement>("a[data-locale-link]");
    if (a && location.hash) a.hash = location.hash;
});
