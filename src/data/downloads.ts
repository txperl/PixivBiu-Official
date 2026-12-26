// What each platform downloads: the page's download section and llms.txt read it from here.

import type { Locale } from "../i18n/locales";
import type { ICONS } from "../icons";
import { m } from "../paraglide/messages.js";
import { LINKS, PLATFORMS, RELEASE_FILES } from "./project";

export interface DownloadFile {
    format: string;
    arch: string;
    href: string;
}
export interface DownloadRow {
    name: string;
    icon: keyof typeof ICONS;
    // The visitor's own platform is marked by it (data-os on <html>, from Base.astro).
    os?: keyof typeof PLATFORMS;
    // The first is what the row itself downloads.
    files: [DownloadFile, ...DownloadFile[]];
}

// A release's file by how its name ends (the App's electron-builder.yml and .goreleaser.yaml name them).
// Its address names the version, so it goes on working after the next release until the site is built
// again. Without it, the release's page.
const file = (end: string): string => {
    const href = RELEASE_FILES.find((url) => url.endsWith(end));
    if (!href && RELEASE_FILES.length > 0)
        console.warn(`[downloads] the latest release has no *${end}; linking to its page`);
    return href ?? LINKS.latest;
};
const DESKTOP = {
    macArm: file("-darwin-arm64.dmg"),
    macIntel: file("-darwin-x64.dmg"),
    windows: file("-windows-x64-setup.exe"),
    appImage: file("-linux-x86_64.AppImage"),
    deb: file("-linux-amd64.deb"),
    rpm: file("-linux-x86_64.rpm"),
};
const CORE = {
    macArm: file("_darwin_arm64.tar.gz"),
    macIntel: file("_darwin_amd64.tar.gz"),
    windowsX64: file("_windows_amd64.zip"),
    windowsArm: file("_windows_arm64.zip"),
    linuxX64: file("_linux_amd64.tar.gz"),
    linuxArm: file("_linux_arm64.tar.gz"),
};

export const isFile = (href: string) => href.startsWith(`${LINKS.releases}/download/`);

export function downloads(locale: Locale): { desktop: DownloadRow[]; core: DownloadRow[] } {
    const apple = m.arch_apple_silicon({}, { locale });
    return {
        desktop: [
            {
                name: PLATFORMS.macos,
                icon: "apple",
                os: "macos",
                files: [
                    { format: "DMG", arch: apple, href: DESKTOP.macArm },
                    { format: "DMG", arch: "Intel", href: DESKTOP.macIntel },
                ],
            },
            {
                name: PLATFORMS.windows,
                icon: "windows",
                os: "windows",
                files: [{ format: "EXE", arch: "x64", href: DESKTOP.windows }],
            },
            {
                name: PLATFORMS.linux,
                icon: "linux",
                os: "linux",
                files: [
                    { format: "AppImage", arch: "x64", href: DESKTOP.appImage },
                    { format: "deb", arch: "x64", href: DESKTOP.deb },
                    { format: "rpm", arch: "x64", href: DESKTOP.rpm },
                ],
            },
        ],
        core: [
            {
                name: PLATFORMS.macos,
                icon: "apple",
                files: [
                    { format: "tar.gz", arch: apple, href: CORE.macArm },
                    { format: "tar.gz", arch: "Intel", href: CORE.macIntel },
                ],
            },
            {
                name: PLATFORMS.windows,
                icon: "windows",
                files: [
                    { format: "zip", arch: "x64", href: CORE.windowsX64 },
                    { format: "zip", arch: "arm64", href: CORE.windowsArm },
                ],
            },
            {
                name: PLATFORMS.linux,
                icon: "linux",
                files: [
                    { format: "tar.gz", arch: "x64", href: CORE.linuxX64 },
                    { format: "tar.gz", arch: "arm64", href: CORE.linuxArm },
                ],
            },
        ],
    };
}
