// The demos' artworks: generated landscapes, the same set the screenshot shows. No real Pixiv work.
// Titles and artist names are Japanese on every page, as they are on Pixiv.
import art1 from "../assets/art/art-1-s.jpg";
import art2 from "../assets/art/art-2-s.jpg";
import art3 from "../assets/art/art-3-s.jpg";
import art4 from "../assets/art/art-4-s.jpg";
import art5 from "../assets/art/art-5-s.jpg";
import art6 from "../assets/art/art-6-s.jpg";
import card2 from "../assets/shots/img-2e6bd7dff3.jpg";
import card5 from "../assets/shots/img-83a72af42e.jpg";
import card1 from "../assets/shots/img-9586949ad9.jpg";
import card6 from "../assets/shots/img-db97283b5b.jpg";
import card3 from "../assets/shots/img-e21d1f7763.jpg";
import viewer from "../assets/shots/img-f4bb3cf0eb.jpg";
import card4 from "../assets/shots/img-f7f0d4f5a6.jpg";

export interface Work {
    id: number;
    title: string;
    artist: string;
    bookmarks: number;
    views: number;
    // How long ago it was posted, in minutes; newest first is the "latest" order.
    age: number;
    pages: number;
    thumb: ImageMetadata;
    // The screenshot's card: image, avatar colour, whether it is bookmarked.
    card: ImageMetadata;
    avatar: string;
    liked?: boolean;
}

// In the screenshot's grid order.
export const WORKS: Work[] = [
    {
        id: 124518302,
        title: "真夜中の湾岸橋と月影",
        artist: "星野ミナト",
        bookmarks: 6420,
        views: 71200,
        age: 40,
        pages: 3,
        thumb: art1,
        card: card1,
        avatar: "#6d88b5",
    },
    {
        id: 124517655,
        title: "海辺を走る最終列車",
        artist: "雨宮ハル",
        bookmarks: 12840,
        views: 146200,
        age: 5 * 60,
        pages: 1,
        thumb: art2,
        card: card2,
        avatar: "#5a9a94",
    },
    {
        id: 124518840,
        title: "雨上がりの木屋町路地",
        artist: "Kurokawa",
        bookmarks: 9310,
        views: 84500,
        age: 2 * 60,
        pages: 2,
        thumb: art3,
        card: card3,
        avatar: "#a5697a",
        liked: true,
    },
    {
        id: 124519107,
        title: "天文台の丘と天の川",
        artist: "蒼井ソラ",
        bookmarks: 3290,
        views: 52300,
        age: 12,
        pages: 1,
        thumb: art4,
        card: card4,
        avatar: "#5d7ba8",
    },
    {
        id: 124516913,
        title: "夕暮れの屋上フェンス",
        artist: "橘カエデ",
        bookmarks: 15600,
        views: 118400,
        age: 8 * 60,
        pages: 1,
        thumb: art5,
        card: card5,
        avatar: "#b87a56",
    },
    {
        id: 124518421,
        title: "蛍舞う石灯籠の参道",
        artist: "森下ツムギ",
        bookmarks: 7890,
        views: 97100,
        age: 60,
        pages: 4,
        thumb: art6,
        card: card6,
        avatar: "#5f8c69",
    },
];

export const VIEWER_IMAGE = viewer;

// "6.4k", as PixivBiu's cards count.
export const compact = (n: number) => `${(n / 1000).toFixed(1)}k`;
