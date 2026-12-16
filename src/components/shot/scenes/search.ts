import { byId } from "../../../data/works";

// The work the search scene opens in the viewer: a four-page work, each page its own cut of the picture.
export const VIEWED = {
    work: byId(124518421),
    pages: [88, 8, 48, 100],
    caption: "夏の夜、灯籠に導かれて森の奥へ。\n全4枚です。",
    tags: ["オリジナル", "風景", "夜景", "灯籠", "蛍", "森"],
    comments: 46,
    size: [2894, 3618] as [number, number],
    posted: "2025-12-27T21:00:00+09:00",
};
