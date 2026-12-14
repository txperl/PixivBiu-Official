import sitemap from "@astrojs/sitemap";
import { paraglideVitePlugin } from "@inlang/paraglide-js";
import { defineConfig } from "astro/config";
import { LOCALES } from "./src/i18n/locales";

// The site's public origin: canonical links, hreflang alternates and the sitemap are absolute.
const SITE = "https://pixivbiu.example.com";

export default defineConfig({
    // Its badge would sit over the footer while the page is being reviewed.
    devToolbar: { enabled: false },
    site: SITE,
    trailingSlash: "always",
    build: { format: "directory" },
    integrations: [
        sitemap({
            i18n: {
                defaultLocale: "en",
                locales: Object.fromEntries(LOCALES.map((l) => [l.path || "en", l.code])),
            },
            filter: (page) => !page.includes("/404"),
        }),
    ],
    vite: {
        // Its ES modules import without file extensions, which only a bundler resolves.
        resolve: { noExternal: ["@material/material-color-utilities"] },
        plugins: [
            paraglideVitePlugin({
                project: "./project.inlang",
                outdir: "./src/paraglide",
                emitTsDeclarations: true,
                // One layout for dev and build: they share outdir, so a build during dev can't
                // swap the files out from under the dev server.
                outputStructure: "message-modules",
            }),
        ],
    },
});
