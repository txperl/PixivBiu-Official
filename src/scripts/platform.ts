// The visitor's desktop platform, for the download buttons. Anything not macOS or Linux is offered
// the Windows build.
export type Platform = { id: "macos" | "windows" | "linux"; name: string };

export function detectPlatform(): Platform {
    const nav = navigator as Navigator & { userAgentData?: { platform?: string } };
    const s = `${nav.userAgent} ${nav.userAgentData?.platform || nav.platform || ""}`.toLowerCase();
    if (s.includes("mac")) return { id: "macos", name: "macOS" };
    if (s.includes("linux") && !s.includes("android")) return { id: "linux", name: "Linux" };
    return { id: "windows", name: "Windows" };
}
