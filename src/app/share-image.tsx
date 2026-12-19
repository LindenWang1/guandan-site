import { ImageResponse } from "next/og";

// Satori, which draws these images, doesn't read oklch, so these are the site's tokens converted to hex.
const COLORS = {
  page: "#0d0706",
  surface: "#201412",
  accent: "#e54f39",
  text: "#f3ecde",
  muted: "#d2c5b2",
  felt: "#113227",
  rim: "#3e0e0f",
  gold: "#e7c270",
};

export const shareImageSize = { width: 1200, height: 630 };

/** Fetches just the glyphs a share image needs from Google Fonts, as TrueType, which Satori can read. */
async function googleFont(family: string, weight: number, text: string) {
  const query = `family=${family.replace(/ /g, "+")}:wght@${weight}&text=${encodeURIComponent(text)}`;
  const css = await (await fetch(`https://fonts.googleapis.com/css2?${query}`)).text();
  const source = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/);
  if (!source) throw new Error(`No TrueType source for ${family}`);
  return (await fetch(source[1])).arrayBuffer();
}

/** The tagline comes as lines, so Chinese never breaks inside a word. */
type ShareImageCopy = { headline: string; tagline: string[]; footnote: string; headlineIsHan: boolean };

export async function shareImage({ headline, tagline: lines, footnote, headlineIsHan }: ShareImageCopy) {
  const tagline = lines.join("");
  const latinText = `${headlineIsHan ? "" : headline}${tagline}${footnote}`;
  const fonts = [
    { name: "Seal", data: await googleFont("Noto Serif SC", 900, `掼蛋${headlineIsHan ? headline : ""}`), weight: 900 as const },
    { name: "Display", data: await googleFont("Bricolage Grotesque", 700, latinText), weight: 700 as const },
    { name: "Han", data: await googleFont("Noto Sans SC", 500, `${tagline}${footnote}`), weight: 500 as const },
  ];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 72,
          padding: "0 96px",
          background: `radial-gradient(circle at 78% 30%, ${COLORS.rim}, ${COLORS.page} 62%)`,
          color: COLORS.text,
          fontFamily: "Display, Han",
        }}
      >
        <div
          style={{
            width: 260,
            height: 260,
            flexShrink: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: COLORS.accent,
            borderRadius: 18,
          }}
        >
          <div
            style={{
              width: 224,
              height: 224,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: `inset 0 0 0 5px ${COLORS.page}`,
              borderRadius: 8,
              fontFamily: "Seal",
              fontSize: 92,
              lineHeight: 1,
              color: COLORS.page,
            }}
          >
            <span>掼</span>
            <span>蛋</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div style={{ fontSize: 132, lineHeight: 0.9, fontFamily: headlineIsHan ? "Seal" : "Display" }}>{headline}</div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 40, lineHeight: 1.25, color: COLORS.muted }}>
            {lines.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </div>
          <div style={{ fontSize: 28, color: COLORS.gold }}>{footnote}</div>
        </div>
      </div>
    ),
    { ...shareImageSize, fonts },
  );
}
