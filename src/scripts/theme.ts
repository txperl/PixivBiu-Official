// The page's theme: light/dark and the seed colour, following PixivBiu's rules
// (frontend/src/lib/theme: color-mode.ts, seed-color.ts, theme-transition.ts).
// Every change is one crossfade of the whole page.
//
// The palettes are CSS generated at build time (src/theme/schemes.ts); painting a theme is setting
// <html data-seed> and .dark. The pre-paint script in Base.astro has already applied the stored
// theme, so this module starts from what the document shows.
import { COLOR_MODE_KEY, DEFAULT_SEED, SEED_COLOR_KEY, SEEDS, type SeedId } from "../theme/seeds";

export type Preference = "system" | "light" | "dark";
export type Mode = "light" | "dark";

export interface ThemeState {
    preference: Preference;
    mode: Mode;
    // seed is what the page shows; saved is the colour the visitor kept (they differ while a
    // swatch is previewed under the pointer).
    seed: SeedId;
    saved: SeedId;
}

const root = document.documentElement;
const system = matchMedia("(prefers-color-scheme: dark)");
const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const isSeed = (v: unknown): v is SeedId => SEEDS.some((s) => s.id === v);
const resolve = (p: Preference): Mode => (p === "system" ? (system.matches ? "dark" : "light") : p);

function read(key: string): string | null {
    try {
        return localStorage.getItem(key);
    } catch {
        return null;
    }
}
function write(key: string, value: string): void {
    try {
        localStorage.setItem(key, value);
    } catch {}
}

const storedPreference = read(COLOR_MODE_KEY);
const preference: Preference =
    storedPreference === "light" || storedPreference === "dark" ? storedPreference : "system";
const shownSeed = root.dataset.seed;
const seed: SeedId = isSeed(shownSeed) ? shownSeed : DEFAULT_SEED;
const state: ThemeState = { preference, mode: resolve(preference), seed, saved: seed };

const listeners = new Set<(s: ThemeState) => void>();
const notify = () => {
    for (const fn of listeners) fn({ ...state });
};

function paint(): void {
    root.classList.toggle("dark", state.mode === "dark");
    root.style.colorScheme = state.mode;
    root.dataset.seed = state.seed;
    notify();
}

// switchTheme runs `update` with CSS transitions off, so every colour flips at once instead of each
// element fading at its own pace. Styles resolve before the guard lifts. [data-theme-motion] opts a
// subtree out (theme.css).
function switchTheme(update: () => void): void {
    root.setAttribute("data-theme-switching", "");
    update();
    getComputedStyle(root).getPropertyValue("color");
    root.removeAttribute("data-theme-switching");
}

// While a view transition runs, the document element takes every pointer event, so a press on a
// theme control never reaches it. The page doesn't move meanwhile, so a press inside a control's box
// belongs to it: run it at once and drop the click that ends it.
function claimPresses(signal: AbortSignal): void {
    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-theme-control] button"), (el) => ({
        box: el.getBoundingClientRect(),
        press: () => el.click(),
    }));
    document.addEventListener(
        "pointerdown",
        (e) => {
            if (e.target !== root || e.button !== 0) return;
            const hit = targets.find(
                ({ box }) =>
                    e.clientX >= box.left && e.clientX <= box.right && e.clientY >= box.top && e.clientY <= box.bottom,
            );
            if (!hit) return;
            e.stopPropagation();
            const drop = new AbortController();
            document.addEventListener(
                "click",
                (c) => {
                    if (c.target === root) c.stopPropagation();
                    drop.abort();
                },
                { capture: true, signal: drop.signal },
            );
            document.addEventListener("pointerup", () => setTimeout(() => drop.abort()), { signal: drop.signal });
            hit.press();
        },
        { capture: true, signal },
    );
}

// ---------- Crossfade ----------
//
// One short crossfade of the whole page (280ms, theme.css). `want` is the newest request; one that
// arrives mid-fade waits for it, so sweeping the colour wall never cuts a fade off half way.
// A crossfade is a still snapshot of the viewport, so it must not outlive a scroll: scrolling skips
// a running fade, and changes made while the page scrolls are painted directly.
const want = { seed: state.seed, preference: state.preference };
let fading: ViewTransition | null = null;
let lastScroll = Number.NEGATIVE_INFINITY;
addEventListener(
    "scroll",
    () => {
        lastScroll = performance.now();
        fading?.skipTransition();
    },
    { passive: true },
);

function change(target: Partial<typeof want>): void {
    Object.assign(want, target);
    if (!fading) flush();
}

function flush(): void {
    const next = { ...want };
    if (next.seed === state.seed && next.preference === state.preference) return;
    const apply = () =>
        switchTheme(() => {
            state.seed = next.seed;
            state.preference = next.preference;
            state.mode = resolve(next.preference);
            paint();
        });
    const looksSame = next.seed === state.seed && resolve(next.preference) === state.mode;
    const still = reducedMotion() || performance.now() - lastScroll < 200;
    if (looksSame || still || !document.startViewTransition) {
        apply();
        flush();
        return;
    }
    const presses = new AbortController();
    claimPresses(presses.signal);
    root.setAttribute("data-theme-crossfade", "");
    fading = document.startViewTransition(apply);
    fading.finished.finally(() => {
        presses.abort();
        root.removeAttribute("data-theme-crossfade");
        fading = null;
        flush();
    });
}

// ---------- Public API ----------

export function setPreference(p: Preference): void {
    write(COLOR_MODE_KEY, p);
    change({ preference: p });
}

// previewSeed shows a colour without keeping it; setSeed keeps it.
export function previewSeed(id: SeedId): void {
    change({ seed: id });
}

export function endPreview(): void {
    change({ seed: state.saved });
}

export function setSeed(id: SeedId): void {
    state.saved = id;
    const hex = SEEDS.find((s) => s.id === id)?.hex;
    if (hex) write(SEED_COLOR_KEY, hex);
    notify();
    change({ seed: id });
}

export function subscribe(fn: (s: ThemeState) => void): void {
    listeners.add(fn);
    fn({ ...state });
}

export const getState = (): ThemeState => ({ ...state });

// `system` follows the OS live.
system.addEventListener("change", () => {
    if (state.preference !== "system") return;
    switchTheme(() => {
        state.mode = resolve("system");
        paint();
    });
});
