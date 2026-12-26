// Facts about PixivBiu the page states. Update them here; nothing else repeats them.
import { repoFacts } from "./github";

const REPO_NAME = "txperl/PixivBiu";
const REPO = `https://github.com/${REPO_NAME}`;

// Version, its date, files, stars and releases come from GitHub at build time (data/github.ts). These are
// only what a build without GitHub shows; bring them up to date now and then. It has no files, so its
// downloads lead to the release's page.
const live = await repoFacts(REPO_NAME, {
    version: "v3.3.0",
    released: "2026-12-26",
    files: [],
    stars: 1524,
    releases: 46,
});

// Stars rounded down to a tenth of a thousand ("1.5k"), so the page never claims more than there are.
const compact = (n: number) => (n < 1000 ? String(n) : `${Math.floor(n / 100) / 10}k`);

export const PROJECT = {
    version: live.version,
    released: live.released,
    stars: compact(live.stars),
    releases: live.releases,
    license: "MIT",
    author: "Trii Hsia",
    firstYear: 2018,
    // The year the page was built: the years band and the footer run up to it.
    thisYear: new Date().getFullYear(),
} as const;

export const LINKS = {
    repo: REPO,
    author: "https://github.com/txperl",
    releases: `${REPO}/releases`,
    latest: `${REPO}/releases/latest`,
    // The latest release's own page, with its notes.
    notes: `${REPO}/releases/tag/${live.version}`,
    docker: `${REPO}/blob/master/docs/DOCKER.md`,
} as const;

// The latest release's files; data/downloads.ts says which is whose.
export const RELEASE_FILES = live.files;

// The desktop builds, by the id Base.astro gives the visitor's own (data-os on <html>).
export const PLATFORMS = { macos: "macOS", windows: "Windows", linux: "Linux" } as const;

export const DOCKER_RUN = [
    "docker run -d --name pixivbiu --restart unless-stopped \\",
    "  -p 127.0.0.1:4001:4001 \\",
    "  -v pixivbiu-data:/data \\",
    '  -v "$PWD/downloads:/downloads" \\',
    "  ghcr.io/txperl/pixivbiu:latest",
] as const;
