import type { APIRoute } from "astro";
import { type DownloadRow, downloads } from "../data/downloads";
import { faq, features } from "../data/facts";
import { LINKS, PROJECT } from "../data/project";
import { LOCALES, localeUrl } from "../i18n/locales";
import { m } from "../paraglide/messages.js";

// The site for language models (llmstxt.org): what PixivBiu is, in English, from the page's own copy.
const L = { locale: "en" } as const;
const lines = (text: string) => text.replaceAll("\n", " ");
const { desktop, core } = downloads("en");
const files = (kind: string, rows: DownloadRow[]) =>
    rows.map((r) => `- ${kind} for ${r.name}: ${r.files.map((f) => `[${f.format}, ${f.arch}](${f.href})`).join(", ")}`);

export const GET: APIRoute = ({ site }) => {
    const url = (path: string) => new URL(path, site).href;
    const text = [
        "# PixivBiu",
        "",
        `> ${m.meta_description({}, L)}`,
        "",
        `- Latest version: [${PROJECT.version}](${LINKS.notes}), released ${PROJECT.released}`,
        `- License: ${PROJECT.license}, open source since ${PROJECT.firstYear}`,
        `- Author: ${PROJECT.author} (${LINKS.author})`,
        `- Desktop: ${lines(m.download_desktop_desc({}, L))}`,
        `- Core: ${lines(m.download_core_desc({}, L))} Also as a Docker image (x64, arm64).`,
        `- Interface languages: ${LOCALES.map((l) => l.name).join(", ")}`,
        "",
        "## Features",
        "",
        ...features("en").map(([title, desc]) => `- ${title}: ${desc}`),
        "",
        "## FAQ",
        "",
        ...faq("en").flatMap(([q, a]) => [`### ${q}`, "", a, ""]),
        "## Download",
        "",
        ...files("Desktop", desktop),
        ...files("Core", core),
        `- [Latest release](${LINKS.latest})`,
        `- [All releases and changelog](${LINKS.releases})`,
        `- [Docker setup guide](${LINKS.docker})`,
        "",
        "## Website",
        "",
        ...LOCALES.map((l) => `- [${l.name}](${url(localeUrl(l.code))})`),
        "",
        "## Optional",
        "",
        `- [Source code on GitHub](${LINKS.repo})`,
        "",
    ].join("\n");
    return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
