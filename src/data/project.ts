// Facts about PixivBiu the page states. Update them here; nothing else repeats them.
const REPO = "https://github.com/txperl/PixivBiu";

export const PROJECT = {
    version: "v3.2.2",
    stars: "1.5k",
    releases: 44,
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
    docker: `${REPO}/blob/master/docs/DOCKER.md`,
} as const;

// The desktop builds, by the id Base.astro gives the visitor's own (data-os on <html>).
export const PLATFORMS = { macos: "macOS", windows: "Windows", linux: "Linux" } as const;

export const DOCKER_RUN = [
    "docker run -d --name pixivbiu --restart unless-stopped \\",
    "  -p 127.0.0.1:4001:4001 \\",
    "  -v pixivbiu-data:/data \\",
    '  -v "$PWD/downloads:/downloads" \\',
    "  ghcr.io/txperl/pixivbiu:latest",
] as const;
