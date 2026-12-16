// The numbers about PixivBiu that change on their own (latest version, stars, releases), read from
// GitHub's REST API once per build. The site is rebuilt when the App publishes a release and once a day
// (docs/DEPLOY.md), so they stay current without any request from the visitor's browser. If GitHub can't
// be reached (offline, rate limit, outage), the build goes on with the last known numbers and says so.

export interface RepoNumbers {
    version: string;
    stars: number;
    releases: number;
}

const API = "https://api.github.com/repos/";

export async function repoNumbers(repo: string, known: RepoNumbers): Promise<RepoNumbers> {
    // A token lifts the limit of 60 requests an hour per address, which shared build machines can reach.
    // It needs no permissions: the repository is public.
    const token = process.env.GITHUB_TOKEN;
    const headers: Record<string, string> = {
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
    const get = async (path: string) => {
        const res = await fetch(`${API}${repo}${path}`, { headers, signal: AbortSignal.timeout(8000) });
        if (!res.ok) throw new Error(`${path || "/"}: HTTP ${res.status}`);
        return res;
    };
    try {
        const [info, latest, list] = await Promise.all([get(""), get("/releases/latest"), get("/releases?per_page=1")]);
        const { stargazers_count: stars } = await info.json();
        const { tag_name: version } = await latest.json();
        // One release a page: the last page's number is the count. Without a "last" link there is one page.
        const last = list.headers.get("link")?.match(/[?&]page=(\d+)>; rel="last"/)?.[1];
        const releases = last ? Number(last) : (await list.json()).length;
        if (typeof stars !== "number" || typeof version !== "string" || !Number.isInteger(releases)) {
            throw new Error("unexpected response");
        }
        return { version, stars, releases };
    } catch (e) {
        console.warn(`[github] ${repo}: ${(e as Error).message}; using the last known numbers`);
        return known;
    }
}
