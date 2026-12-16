// The demos' artworks: six generated landscapes, no real Pixiv work. A card shows a square cut of a
// 16:9 picture, so one picture gives two works: `focus` is where the cut sits, 0 (left) to 100 (right).
// Titles and artist names are Japanese on every page, as they are on Pixiv.
import art1 from "../assets/art/art-1.jpg";
import art1s from "../assets/art/art-1-s.jpg";
import art2 from "../assets/art/art-2.jpg";
import art2s from "../assets/art/art-2-s.jpg";
import art3 from "../assets/art/art-3.jpg";
import art3s from "../assets/art/art-3-s.jpg";
import art4 from "../assets/art/art-4.jpg";
import art4s from "../assets/art/art-4-s.jpg";
import art5 from "../assets/art/art-5.jpg";
import art5s from "../assets/art/art-5-s.jpg";
import art6 from "../assets/art/art-6.jpg";
import art6s from "../assets/art/art-6-s.jpg";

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
    // The picture, and a small one for the demos' list rows.
    art: ImageMetadata;
    thumb: ImageMetadata;
    focus: number;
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
        title: "真夜中の湾岸橋と月影",
        artist: A.minato,
        bookmarks: 6420,
        views: 71200,
        age: 40,
        pages: 3,
        art: art1,
        thumb: art1s,
        focus: 30,
    },
    {
        id: 124517655,
        title: "海辺を走る最終列車",
        artist: A.haru,
        bookmarks: 12840,
        views: 146200,
        age: 5 * 60,
        pages: 1,
        art: art2,
        thumb: art2s,
        focus: 18,
    },
    {
        id: 124518840,
        title: "雨上がりの木屋町路地",
        artist: A.kurokawa,
        bookmarks: 9310,
        views: 84500,
        age: 2 * 60,
        pages: 2,
        art: art3,
        thumb: art3s,
        focus: 50,
        manga: true,
        liked: true,
    },
    {
        id: 124519107,
        title: "天文台の丘と天の川",
        artist: A.sora,
        bookmarks: 3290,
        views: 52300,
        age: 12,
        pages: 1,
        art: art4,
        thumb: art4s,
        focus: 88,
    },
    {
        id: 124516913,
        title: "夕暮れの屋上フェンス",
        artist: A.kaede,
        bookmarks: 15600,
        views: 118400,
        age: 8 * 60,
        pages: 1,
        art: art5,
        thumb: art5s,
        focus: 45,
    },
    {
        id: 124518421,
        title: "蛍舞う石灯籠の参道",
        artist: A.tsumugi,
        bookmarks: 7890,
        views: 97100,
        age: 60,
        pages: 4,
        art: art6,
        thumb: art6s,
        focus: 85,
    },
];

// Seven more for the screenshot's grids: the other cut of each picture, and one more of the alley.
const MORE_WORKS: Work[] = [
    {
        id: 124519532,
        title: "港町の灯り",
        artist: A.minato,
        bookmarks: 4180,
        views: 48900,
        age: 3 * 60,
        pages: 1,
        art: art1,
        thumb: art1s,
        focus: 100,
    },
    {
        id: 124517980,
        title: "星の海、静かな夜",
        artist: A.minato,
        bookmarks: 8760,
        views: 90300,
        age: 26 * 60,
        pages: 2,
        art: art2,
        thumb: art2s,
        focus: 100,
        liked: true,
    },
    {
        id: 124516254,
        title: "軒先の提灯",
        artist: A.minato,
        bookmarks: 2950,
        views: 31800,
        age: 50 * 60,
        pages: 1,
        art: art3,
        thumb: art3s,
        focus: 0,
    },
    {
        id: 124519870,
        title: "天の川と入り江の町",
        artist: A.minato,
        bookmarks: 11320,
        views: 126700,
        age: 4 * 24 * 60,
        pages: 1,
        art: art4,
        thumb: art4s,
        focus: 0,
        ai: true,
    },
    {
        id: 124515601,
        title: "夕凪の海",
        artist: A.minato,
        bookmarks: 5240,
        views: 60100,
        age: 6 * 24 * 60,
        pages: 3,
        art: art5,
        thumb: art5s,
        focus: 100,
        manga: true,
    },
    {
        id: 124514873,
        title: "森の池と蛍",
        artist: A.minato,
        bookmarks: 7030,
        views: 77400,
        age: 9 * 24 * 60,
        pages: 1,
        art: art6,
        thumb: art6s,
        focus: 0,
    },
    {
        id: 124513442,
        title: "雨の夜、帰り道",
        artist: A.minato,
        bookmarks: 3610,
        views: 40200,
        age: 12 * 24 * 60,
        pages: 1,
        art: art3,
        thumb: art3s,
        focus: 100,
    },
];

export const ALL_WORKS = [...WORKS, ...MORE_WORKS];

export const byId = (id: number): Work => {
    const w = ALL_WORKS.find((x) => x.id === id);
    if (!w) throw new Error(`No work ${id}`);
    return w;
};

// "6.4k", for the Sort demo's figures.
export const compact = (n: number) => `${(n / 1000).toFixed(1)}k`;
