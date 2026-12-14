// Every language has every message: the same keys, and the same {inputs} in each.
import { readdirSync, readFileSync } from "node:fs";

const dir = new URL("../messages/", import.meta.url);
const inputs = (v: unknown) =>
    [...JSON.stringify(v).matchAll(/\{(\w+)\}/g)]
        .map((x) => x[1])
        .filter((x, i, a) => a.indexOf(x) === i)
        .sort()
        .join(",");
const files = readdirSync(dir).filter((f) => f.endsWith(".json"));
const load = (f: string): Record<string, unknown> => {
    const { $schema: _, ...messages } = JSON.parse(readFileSync(new URL(f, dir), "utf8"));
    return messages;
};
const base = load("en.json");
let failed = false;
for (const file of files) {
    const messages = load(file);
    for (const key of new Set([...Object.keys(base), ...Object.keys(messages)])) {
        const problem = !(key in messages)
            ? "missing"
            : !(key in base)
              ? "not in en.json"
              : inputs(messages[key]) !== inputs(base[key])
                ? `inputs {${inputs(messages[key])}} differ from en's {${inputs(base[key])}}`
                : null;
        if (problem) {
            console.error(`${file}: ${key}: ${problem}`);
            failed = true;
        }
    }
}
if (failed) process.exit(1);
console.log(`${files.length} languages, ${Object.keys(base).length} messages each.`);
