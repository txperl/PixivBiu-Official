// The demos' works: made up, each with a generated picture of its own, src/assets/art/<key>.jpg (the
// slot of that key in art/brief.json; `bun run art:gen`, then `bun run art`). Titles and artist names
// are Japanese on every page, as they are on Pixiv.
const PICTURES = import.meta.glob<ImageMetadata>("../assets/art/*.jpg", { eager: true, import: "default" });

export function picture(key: string): ImageMetadata {
    const p = PICTURES[`../assets/art/${key}.jpg`];
    if (!p) throw new Error(`No picture ${key}`);
    return p;
}

export interface Artist {
    id: number;
    name: string;
    account: string;
}

export interface Work {
    id: number;
    title: string;
    artist: Artist;
    bookmarks: number;
    views: number;
    // How long ago it was posted, in minutes; newest first is the "latest" order.
    age: number;
    pages: number;
    // Its picture (the first page's).
    key: string;
    liked?: boolean;
    // A manga rather than an illustration; a work Pixiv marks as AI-generated (the search demo drops it).
    manga?: boolean;
    ai?: boolean;
}

export const ARTISTS = {
    minato: { id: 31826504, name: "星野ミナト", account: "minato_hoshino" },
    haru: { id: 20573318, name: "雨宮ハル", account: "haru_amamiya" },
    kurokawa: { id: 48120967, name: "Kurokawa", account: "kurokawa_k" },
    sora: { id: 15903452, name: "蒼井ソラ", account: "sora_aoi" },
    kaede: { id: 27461190, name: "橘カエデ", account: "kaede_tachibana" },
    tsumugi: { id: 39017745, name: "森下ツムギ", account: "tsumugi_m" },
} as const satisfies Record<string, Artist>;

const A = ARTISTS;

// The feature demos use the first six, in this order.
export const WORKS: Work[] = [
    {
        id: 124518302,
        title: "放課後、屋上で",
        artist: A.minato,
        bookmarks: 6420,
        views: 71200,
        age: 40,
        pages: 3,
        key: "minato-1",
    },
    {
        id: 124517655,
        title: "ひまわりと白いワンピース",
        artist: A.haru,
        bookmarks: 5480,
        views: 58700,
        age: 5 * 60,
        pages: 1,
        key: "haru",
    },
    {
        id: 124518840,
        title: "全力スパイク",
        artist: A.kurokawa,
        bookmarks: 9310,
        views: 84500,
        age: 2 * 60,
        pages: 2,
        key: "kurokawa",
        manga: true,
        liked: true,
    },
    {
        id: 124519107,
        title: "夏の昼下がり",
        artist: A.sora,
        bookmarks: 3290,
        views: 52300,
        age: 12,
        pages: 1,
        key: "sora",
    },
    {
        id: 124516913,
        title: "風を切って",
        artist: A.kaede,
        bookmarks: 15600,
        views: 118400,
        age: 8 * 60,
        pages: 1,
        key: "kaede",
    },
    {
        id: 124518421,
        title: "海辺の夏休み",
        artist: A.tsumugi,
        bookmarks: 7890,
        views: 97100,
        age: 60,
        pages: 4,
        key: "tsumugi-1",
    },
];

// Six more: five by the artist the author scene visits, and a landscape by haru.
const MORE_WORKS: Work[] = [
    {
        id: 124519532,
        title: "海沿いドライブ",
        artist: A.minato,
        bookmarks: 4180,
        views: 48900,
        age: 3 * 60,
        pages: 1,
        key: "minato-2",
    },
    {
        id: 124517980,
        title: "桜の下でお昼ごはん",
        artist: A.minato,
        bookmarks: 8760,
        views: 90300,
        age: 26 * 60,
        pages: 2,
        key: "minato-3",
        liked: true,
    },
    {
        id: 124516254,
        title: "花火の夜",
        artist: A.minato,
        bookmarks: 2950,
        views: 31800,
        age: 50 * 60,
        pages: 1,
        key: "minato-4",
    },
    {
        id: 124519870,
        title: "日曜日の朝",
        artist: A.minato,
        bookmarks: 11320,
        views: 126700,
        age: 4 * 24 * 60,
        pages: 1,
        key: "minato-5",
        ai: true,
    },
    {
        id: 124514873,
        title: "夏の無人駅",
        artist: A.minato,
        bookmarks: 7030,
        views: 77400,
        age: 9 * 24 * 60,
        pages: 1,
        key: "minato-7",
    },
    {
        id: 124518096,
        title: "ひまわり畑",
        artist: A.haru,
        bookmarks: 12840,
        views: 146200,
        age: 2 * 24 * 60,
        pages: 1,
        key: "haru-2",
    },
];

// Two from earlier years: what the App's Popular picks reaches and a search's newest pages don't.
const YEAR = 365 * 24 * 60;
export const OLDER_WORKS: Work[] = [
    {
        id: 98216040,
        title: "虹が出た",
        artist: A.minato,
        bookmarks: 42300,
        views: 388000,
        age: 3 * YEAR,
        pages: 3,
        key: "minato-6",
        manga: true,
    },
    {
        id: 107340925,
        title: "雪の日の窓辺",
        artist: A.minato,
        bookmarks: 28700,
        views: 251000,
        age: 2 * YEAR,
        pages: 1,
        key: "minato-8",
    },
];

// What a search's newest pages hold.
export const ALL_WORKS = [...WORKS, ...MORE_WORKS];

export const byId = (id: number): Work => {
    const w = [...ALL_WORKS, ...OLDER_WORKS].find((x) => x.id === id);
    if (!w) throw new Error(`No work ${id}`);
    return w;
};

// "6.4k", for the Sort demo's figures.
export const compact = (n: number) => `${(n / 1000).toFixed(1)}k`;
