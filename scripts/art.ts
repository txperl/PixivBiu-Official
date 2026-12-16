// Takes the demo works' pictures into the site: every art/gpt/<key>.{png,jpg,webp} (any size, from
// `bun run art:gen` or by hand) becomes src/assets/art/<key>.jpg, at most 1600 on its long edge. It
// names the brief's keys that have no picture and the pictures whose shape is not the one asked for.
import { mkdirSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";

interface Slot {
    key: string;
    aspect: string;
}

const root = new URL("../", import.meta.url).pathname;
const { slots }: { slots: Slot[] } = JSON.parse(readFileSync(join(root, "art/brief.json"), "utf8"));
const IMAGE = /\.(png|jpe?g|webp)$/i;
const ratio = (aspect: string) => {
    const [w = 1, h = 1] = aspect.split(":").map(Number);
    return w / h;
};

const from = join(root, "art/gpt");
// Made anew each time, so a picture taken out of art/gpt/ leaves the site too.
const to = join(root, "src/assets/art");
rmSync(to, { recursive: true, force: true });
mkdirSync(to, { recursive: true });
const files = readdirSync(from).filter((f) => IMAGE.test(f));
for (const file of files) {
    const key = file.replace(IMAGE, "");
    const img = sharp(join(from, file));
    const { width = 1, height = 1 } = await img.metadata();
    // Within 3% of the shape asked for: the model rounds to the sizes it makes.
    const slot = slots.find((s) => s.key === key);
    if (slot && Math.abs(width / height / ratio(slot.aspect) - 1) > 0.03)
        console.log(`${key}: ${width}×${height}, not ${slot.aspect}`);
    await img
        .resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: true })
        .jpeg({ quality: 84, mozjpeg: true })
        .toFile(join(to, `${key}.jpg`));
}
const missing = slots.filter((s) => !files.some((f) => f.replace(IMAGE, "") === s.key)).map((s) => s.key);
console.log(`${files.length} pictures${missing.length ? `; missing ${missing.join(", ")}` : ""}`);
