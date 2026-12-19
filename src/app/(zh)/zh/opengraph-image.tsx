import { shareImage, shareImageSize } from "../../share-image";

export const alt = "掼蛋，两人搭档的纸牌游戏，配一枚朱红色的“掼蛋”印章";
export const size = shareImageSize;
export const contentType = "image/png";

export default function Image() {
  return shareImage({
    headline: "掼蛋",
    tagline: ["两人搭档的纸牌游戏，", "在浏览器里免费开打"],
    footnote: "五个难度的 AI · 中文和 English",
    headlineIsHan: true,
  });
}
