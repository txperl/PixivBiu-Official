import { byId } from "../../../data/works";

// The work the search scene opens in the viewer: a four-page work, each page a picture of its own.
export const VIEWED = {
    work: byId(124518421),
    pages: ["tsumugi-1", "tsumugi-2", "tsumugi-3", "tsumugi-4"],
    caption: "夏休み、海辺の町での一日。\n全4枚です。",
    tags: ["オリジナル", "女の子", "夏", "海", "麦わら帽子", "かき氷"],
    comments: 46,
    size: [2480, 3720] as [number, number],
    posted: "2025-12-27T21:00:00+09:00",
};
