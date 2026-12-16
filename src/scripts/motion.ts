// Small motion helpers shared by the page's demos. Each respects reduced motion.
export const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
export const EASE = "cubic-bezier(0.32, 0.72, 0, 1)";

export const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s) as T;
export const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [
    ...r.querySelectorAll<T>(s),
];

export function onView(el: Element, fn: () => void, threshold = 0): void {
    const io = new IntersectionObserver(
        (es) => {
            if (!es.some((e) => e.isIntersecting)) return;
            io.disconnect();
            fn();
        },
        { threshold },
    );
    io.observe(el);
}

export function tween(from: number, to: number, ms: number, step: (x: number) => void, done: () => void): void {
    if (reduced) {
        step(to);
        done();
        return;
    }
    const t0 = performance.now();
    const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2);
    const tick = (now: number) => {
        const k = Math.min(1, (now - t0) / ms);
        step(from + (to - from) * ease(k));
        if (k < 1) requestAnimationFrame(tick);
        else done();
    };
    tick(t0);
}

// Text states swap (transitions.dev): the old text leaves upward through a light blur, the new text
// comes up from below. `apply` makes the change (text, or a state attribute).
const swapping = new WeakMap<Element, { key: string; timer?: number }>();
export function swap(el: HTMLElement, key: string, apply: () => void): void {
    const s = swapping.get(el) ?? { key: "" };
    if (s.key === key) return;
    s.key = key;
    swapping.set(el, s);
    if (reduced) {
        apply();
        return;
    }
    clearTimeout(s.timer);
    el.classList.add("t-swap", "is-exit");
    s.timer = window.setTimeout(() => {
        apply();
        el.classList.replace("is-exit", "is-enter-start");
        void el.offsetHeight;
        el.classList.remove("is-enter-start");
    }, 150);
}
export const swapText = (el: HTMLElement, text: string) => swap(el, text, () => (el.textContent = text));
// Sets text at once, as a demo's reset does; the next swap to other text then runs.
export function setText(el: HTMLElement, text: string): void {
    const s = swapping.get(el);
    if (s) {
        clearTimeout(s.timer);
        s.key = text;
    }
    el.classList.remove("is-exit", "is-enter-start");
    el.textContent = text;
}

// Number pop-in (transitions.dev): only the digits that changed rise in, one after another.
export function popNumber(el: HTMLElement, value: number | string): void {
    const str = String(value);
    const prev = el.textContent ?? "";
    if (reduced || prev === str) {
        el.textContent = str;
        return;
    }
    const same = prev.length === str.length;
    let k = 0;
    el.replaceChildren(
        ...[...str].map((ch, i) => {
            const d = document.createElement("span");
            d.className = "t-digit";
            d.textContent = ch;
            if (!(same && prev[i] === ch)) {
                d.classList.add("pop");
                d.style.animationDelay = `${k++ * 55}ms`;
            }
            return d;
        }),
    );
}

// Sections rise in as they enter the viewport.
export function mountReveal(): void {
    const io = new IntersectionObserver(
        (es) => {
            for (const e of es) {
                if (!e.isIntersecting) continue;
                e.target.classList.add("revealed");
                io.unobserve(e.target);
            }
        },
        { threshold: 0.08, rootMargin: "0px 0px -24px 0px" },
    );
    const root = document.documentElement;
    for (const el of $$("[data-reveal]")) {
        // A page opened in place by a language switch has what is on screen there already.
        if (root.dataset.landing !== undefined) {
            const r = el.getBoundingClientRect();
            if (r.bottom > 0 && r.top < innerHeight) el.classList.add("revealed");
        }
        io.observe(el);
    }
    delete root.dataset.landing;
}
