// PixivBiu's sliding-pill controls (SectionTabs, Segmented): the pill snaps on layout changes and
// slides when the choice changes. Returns a setter that moves the choice, snapping unless told to slide.
import { $, $$ } from "./motion";

export function mountPill(
    root: HTMLElement,
    attr: string,
    onPick: (value: string) => void,
): (value: string, slide?: boolean) => void {
    const pill = $(".pill", root);
    const items = $$<HTMLButtonElement>("button", root);
    function place(animate: boolean): void {
        const on = items.find((b) => b.getAttribute(attr) === "true");
        if (!on) return;
        if (!animate) pill.style.transition = "none";
        pill.style.width = `${on.offsetWidth}px`;
        pill.style.transform = `translateX(${on.offsetLeft}px)`;
        if (!animate) {
            void pill.offsetWidth;
            pill.style.removeProperty("transition");
        }
    }
    function select(b: HTMLButtonElement | undefined, animate: boolean): boolean {
        if (!b || b.getAttribute(attr) === "true") return false;
        for (const x of items) x.setAttribute(attr, String(x === b));
        place(animate);
        return true;
    }
    for (const b of items) b.addEventListener("click", () => select(b, true) && onPick(b.dataset.value ?? ""));
    new ResizeObserver(() => place(false)).observe(root);
    requestAnimationFrame(() => place(false));
    return (value, slide = false) =>
        select(
            items.find((b) => b.dataset.value === value),
            slide,
        );
}
