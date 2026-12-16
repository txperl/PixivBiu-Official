// The share assets, taken from the page itself (`bun run og`); commit what it writes.
// - src/assets/og/<lang>.jpg: each language's share card, photographed from /og/<lang>/ under the dev
//   server, light mode, default colour, motion reduced so the screenshot shows its finished state.
// - public/apple-touch-icon.png: the App icon, full-bleed and opaque as iOS wants it (iOS rounds it).
// Run it again after changing the tagline or the opening screenshot.
import { spawn } from "node:child_process";
import { mkdirSync } from "node:fs";
import { chromium } from "playwright";
import sharp from "sharp";
import { LOCALES } from "../src/i18n/locales";

const root = new URL("../", import.meta.url);
const PORT = 4399;
const ORIGIN = `http://127.0.0.1:${PORT}`;
// The card is 1200×630 CSS pixels, taken at 2× for sharp previews on high-density screens.
const SIZE = { width: 1200, height: 630 };

async function touchIcon(): Promise<void> {
    const out = new URL("public/apple-touch-icon.png", root).pathname;
    // The macOS icon sits inset in its canvas with see-through corners: cut to the squircle, then fill the
    // corners with its own pink (iOS masks them away; transparency would turn black).
    const squircle = await sharp(new URL("src/assets/icon.png", root).pathname).trim().toBuffer();
    const { width = 0, height = 0 } = await sharp(squircle).metadata();
    const { data } = await sharp(squircle)
        .extract({ left: Math.round(width * 0.02), top: Math.round(height / 2), width: 1, height: 1 })
        .raw()
        .toBuffer({ resolveWithObject: true });
    await sharp(squircle)
        .flatten({ background: { r: data[0] ?? 0, g: data[1] ?? 0, b: data[2] ?? 0 } })
        .resize(180, 180)
        .png()
        .toFile(out);
    console.log("public/apple-touch-icon.png");
}

async function waitFor(url: string, ms = 60_000): Promise<void> {
    const until = Date.now() + ms;
    while (Date.now() < until) {
        try {
            if ((await fetch(url)).ok) return;
        } catch {}
        await new Promise((r) => setTimeout(r, 300));
    }
    throw new Error(`${url} did not come up`);
}

async function cards(): Promise<void> {
    const dir = new URL("src/assets/og/", root);
    mkdirSync(dir, { recursive: true });
    // Its own server, beside any dev server already running for the page (Astro allows one unless told).
    const server = spawn("bunx", ["astro", "dev", "--port", String(PORT), "--host", "127.0.0.1", "--ignore-lock"], {
        cwd: root.pathname,
        stdio: ["ignore", "ignore", "inherit"],
    });
    try {
        await waitFor(`${ORIGIN}/og/`);
        const browser = await chromium.launch();
        const page = await browser.newPage({
            viewport: SIZE,
            deviceScaleFactor: 2,
            colorScheme: "light",
            reducedMotion: "reduce",
        });
        // A cold dev server optimises its dependencies on the first visit and reloads the page under it:
        // let that happen once, before the pictures.
        for (let tries = 0; ; tries++) {
            try {
                await page.goto(`${ORIGIN}/og/`, { waitUntil: "networkidle" });
                break;
            } catch (e) {
                if (tries === 2) throw e;
            }
        }
        for (const l of LOCALES) {
            const name = l.path || "en";
            await page.goto(`${ORIGIN}/og/${l.path ? `${l.path}/` : ""}`, { waitUntil: "networkidle" });
            await page.evaluate(async () => {
                await document.fonts.ready;
                await Promise.all([...document.images].map((img) => img.decode().catch(() => {})));
            });
            await page.screenshot({
                path: new URL(`${name}.jpg`, dir).pathname,
                type: "jpeg",
                quality: 86,
                clip: { x: 0, y: 0, ...SIZE },
            });
            console.log(`src/assets/og/${name}.jpg`);
        }
        await browser.close();
    } finally {
        server.kill();
    }
}

await touchIcon();
await cards();
