// The theme colours PixivBiu ships (frontend/src/lib/theme/seed-color.ts): terracotta, then
// traditional Japanese colours around the hue wheel. `romaji` labels a swatch on the Japanese page,
// where the colour's own name is already the heading.
export const SEEDS = [
    { id: "terracotta", hex: "#C8553D", romaji: "Terracotta" },
    { id: "amber", hex: "#F8B500", romaji: "Yamabuki" },
    { id: "pine", hex: "#316745", romaji: "Chitosemidori" },
    { id: "teal", hex: "#478384", romaji: "Seiheki" },
    { id: "lapis", hex: "#1E50A2", romaji: "Ruri" },
    { id: "aster", hex: "#867BA9", romaji: "Shion" },
    { id: "azalea", hex: "#F2558F", romaji: "Tsutsuji" },
] as const;

export type SeedId = (typeof SEEDS)[number]["id"];

export const DEFAULT_SEED: SeedId = "terracotta";

// Storage keys and values are PixivBiu's own (lib/theme/color-mode.ts, seed-color.ts).
export const COLOR_MODE_KEY = "pixivbiu.theme";
export const SEED_COLOR_KEY = "pixivbiu.seed-color";
