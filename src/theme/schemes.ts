// Build time only: every seed's Material You scheme, generated exactly as PixivBiu does at runtime
// (frontend/src/lib/theme/dynamic-color.ts: SchemeTonalSpot, contrast 0), written out as CSS.
// The page switches theme by setting <html data-seed> and .dark; no palette ships to the browser.
import {
    argbFromHex,
    type DynamicScheme,
    Hct,
    hexFromArgb,
    MaterialDynamicColors,
    SchemeTonalSpot,
} from "@material/material-color-utilities";
import { DEFAULT_SEED, SEEDS } from "./seeds";

const colors = new MaterialDynamicColors();

// The page's names for M3 roles, as in PixivBiu's frontend/src/styles/material-you.css.
const VARS = {
    background: "surface",
    foreground: "onSurface",
    primary: "primary",
    "primary-foreground": "onPrimary",
    "primary-container": "primaryContainer",
    "on-primary-container": "onPrimaryContainer",
    secondary: "secondaryContainer",
    "secondary-foreground": "onSecondaryContainer",
    muted: "surfaceVariant",
    "muted-foreground": "onSurfaceVariant",
    accent: "tertiaryContainer",
    "accent-foreground": "onTertiaryContainer",
    border: "outlineVariant",
    outline: "outline",
    "surface-low": "surfaceContainerLow",
    "surface-mid": "surfaceContainer",
    "surface-high": "surfaceContainerHigh",
    "surface-highest": "surfaceContainerHighest",
    "inverse-surface": "inverseSurface",
    "inverse-on-surface": "inverseOnSurface",
    "inverse-primary": "inversePrimary",
    tertiary: "tertiary",
    destructive: "error",
} as const;

type Role = (typeof VARS)[keyof typeof VARS];

function role(scheme: DynamicScheme, name: Role): string {
    const color = (colors[name] as () => { getArgb(s: DynamicScheme): number }).call(colors);
    return hexFromArgb(color.getArgb(scheme));
}

const scheme = (hex: string, dark: boolean) => new SchemeTonalSpot(Hct.fromInt(argbFromHex(hex)), dark, 0);

const block = (selector: string, decls: [string, string][]) =>
    `${selector}{${decls.map(([k, v]) => `--${k}:${v}`).join(";")}}`;

export function themeCss(): string {
    const rules: string[] = [];
    for (const seed of SEEDS) {
        for (const dark of [false, true]) {
            const s = scheme(seed.hex, dark);
            const on = `[data-seed="${seed.id}"]`;
            // Without JavaScript the page has no data-seed: the default seed, light.
            const page = dark ? `:root${on}.dark` : seed.id === DEFAULT_SEED ? `:root,:root${on}` : `:root${on}`;
            rules.push(
                block(
                    page,
                    Object.entries(VARS).map(([k, r]) => [k, role(s, r)]),
                ),
            );
            // A swatch shows the primary its seed gives in the current mode, as PixivBiu's do.
            rules.push(
                block(`${dark ? ".dark " : ""}.swatch${on}`, [
                    ["swatch", role(s, "primary")],
                    ["swatch-ink", role(s, "onPrimary")],
                ]),
            );
        }
    }
    return rules.join("\n");
}

// What the pre-paint script needs: stored seed hex → seed id.
export const seedIdsByHex = (): Record<string, string> => Object.fromEntries(SEEDS.map((s) => [s.hex, s.id]));
