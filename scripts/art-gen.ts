// Generates the demo works' pictures from art/brief.json with GPT 6.3 Astra through the Codex CLI, into
// art/gpt/<key>.png (git-ignored; `bun run art` takes them into the site).
//   bun run art:gen                         every slot not yet drawn
//   bun run art:gen --only minato-1,sora    just these
//   bun run art:gen --only sora --force     draw it again
// Codex only draws: each run is read-only, and the picture is collected from where Codex keeps what it
// generates, the newest file made during the run.
import { spawnSync } from "node:child_process";
import {
    copyFileSync,
    existsSync,
    mkdirSync,
    readdirSync,
    readFileSync,
    rmSync,
    statSync,
    writeFileSync,
} from "node:fs";
import { homedir } from "node:os";
import { extname, join } from "node:path";

interface Slot {
    key: string;
    artist: string;
    aspect: "2:3" | "3:2" | "1:1";
    subject: string;
    // A style of its own, in place of its artist's.
    style?: string;
    // Another work by the same artist, for its style; or the first page of this same work.
    ref?: string;
    pageOf?: string;
}
interface Brief {
    common: string;
    artists: Record<string, string>;
    slots: Slot[];
}

const root = new URL("../", import.meta.url).pathname;
const brief: Brief = JSON.parse(readFileSync(join(root, "art/brief.json"), "utf8"));
const IMAGE = /\.(png|jpe?g|webp)$/i;

// Where Codex keeps the pictures it generates.
const OUT = join(homedir(), ".codex/generated_images");
const command = (prompt: string, ref?: string) => [
    "codex",
    "exec",
    "-m",
    "gpt-6.3-astra",
    "-s",
    "read-only",
    "--skip-git-repo-check",
    prompt,
    // Last: -i takes every value after it.
    ...(ref ? ["-i", ref] : []),
];

const rest = process.argv.slice(2);
const onlyAt = rest.indexOf("--only");
const only = onlyAt >= 0 ? new Set((rest[onlyAt + 1] ?? "").split(",")) : undefined;
const force = rest.includes("--force");
const dir = join(root, "art/gpt");
mkdirSync(join(dir, "log"), { recursive: true });

const drawn = (key: string) => readdirSync(dir).find((f) => IMAGE.test(f) && f.replace(IMAGE, "") === key);

// The newest picture under Codex's folder made after `since`.
function newPicture(since: number): string | undefined {
    let newest: { path: string; at: number } | undefined;
    const walk = (d: string) => {
        if (!existsSync(d)) return;
        for (const e of readdirSync(d, { withFileTypes: true })) {
            const p = join(d, e.name);
            if (e.isDirectory()) walk(p);
            else if (IMAGE.test(e.name)) {
                const at = statSync(p).mtimeMs;
                if (at > since && at > (newest?.at ?? 0)) newest = { path: p, at };
            }
        }
    };
    walk(OUT);
    return newest?.path;
}

function prompt(slot: Slot, ref?: string): string {
    const shape = { "2:3": "portrait, 2:3", "3:2": "landscape, 3:2", "1:1": "square, 1:1" }[slot.aspect];
    const refNote =
        ref &&
        (slot.pageOf
            ? "Reference: the attached image is page 1 of the same work: keep the same character, outfit and art style."
            : "Reference: the attached image is another work by the same artist: match its art style and rendering, not its subject.");
    return [
        "Generate exactly one image with your image generation tool, then stop. Don't write or change any files and don't run commands.",
        "",
        `Picture (${shape}): ${slot.subject}`,
        "",
        `Art style: ${slot.style ?? brief.artists[slot.artist]}`,
        "",
        brief.common,
        ...(refNote ? ["", refNote] : []),
    ].join("\n");
}

for (const slot of brief.slots) {
    if (only && !only.has(slot.key)) continue;
    if (drawn(slot.key) && !force) {
        console.log(`${slot.key}: already drawn`);
        continue;
    }
    let ref: string | undefined;
    const base = slot.pageOf ?? slot.ref;
    if (base) {
        const r = drawn(base);
        if (!r) {
            console.log(`${slot.key}: skipped, draw ${base} first`);
            continue;
        }
        ref = join(dir, r);
    }
    let picture: string | undefined;
    // The image service fails now and then when busy: three tries.
    for (let tries = 1; tries <= 3 && !picture; tries++) {
        const since = Date.now();
        console.log(`${slot.key}: drawing${tries > 1 ? `, try ${tries}` : ""}…`);
        const [cmd = "", ...args] = command(prompt(slot, ref), ref);
        const { stdout, stderr } = spawnSync(cmd, args, { cwd: root, encoding: "utf8", maxBuffer: 64 << 20 });
        writeFileSync(join(dir, "log", `${slot.key}.txt`), `${stdout}\n--- stderr ---\n${stderr}`);
        picture = newPicture(since);
    }
    if (!picture) {
        console.log(`${slot.key}: no picture; see art/gpt/log/${slot.key}.txt`);
        continue;
    }
    const old = drawn(slot.key);
    if (old) rmSync(join(dir, old));
    const target = join(dir, `${slot.key}${extname(picture).toLowerCase()}`);
    copyFileSync(picture, target);
    console.log(`${slot.key}: ${target.slice(root.length)}`);
}
