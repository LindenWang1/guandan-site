import { shareImage, shareImageSize } from "../share-image";

export const alt = "Guandan, the partnership card game, with a cinnabar seal reading 掼蛋";
export const size = shareImageSize;
export const contentType = "image/png";

export default function Image() {
  return shareImage({
    headline: "Guandan",
    tagline: ["The partnership card game,", "free in your browser"],
    footnote: "Five levels of AI · English and 中文",
    headlineIsHan: false,
  });
}
