import { ImageResponse } from "next/og";

import { siNextdotjs, siReact, siShadcnui, siTailwindcss, siTanstack, siTypescript } from "simple-icons";
import colors from "tailwindcss/colors";

import { homepageSubtitle } from "../../app/social/screen-metadata";
import { AppLogo } from "../../components/app-logo";
import { APP_CONFIG } from "../../config/app-config";
import type { ScreenIconName } from "../../config/screen";
import { fonts } from "./fonts";
import { loadIllustration, toHex } from "./illustration";

const foreground = toHex(colors.neutral[950]);

// Keep the artwork in place when screens are added or reordered.
const topRow: ScreenIconName[] = [
  "invoice",
  "logistics",
  "crm",
  "crypto",
  "academy",
  "tasks",
  "mail",
  "default",
  "calendar",
  "analytics",
  "finance",
  "kanban",
  "chat",
  "products",
];
const bottomRow: ScreenIconName[] = [
  "hr",
  "login-split",
  "productivity",
  "infrastructure",
  "file-manager",
  "signup-branded",
  "ecommerce",
  "patient-monitoring",
  "users",
  "pos",
  "profile",
  "roles",
  "login-branded",
  "signup-split",
];

const technologies = [
  { icon: siNextdotjs, color: foreground },
  { icon: siTanstack, color: foreground },
  { icon: siReact, color: toHex(colors.sky[600]) },
  { icon: siTypescript, color: `#${siTypescript.hex}` },
  { icon: siTailwindcss, color: toHex(colors.cyan[500]) },
  { icon: siShadcnui, color: foreground },
];

function Tile({ icon, size = 70 }: { icon: ScreenIconName; size?: number }) {
  return (
    // biome-ignore lint/performance/noImgElement: ImageResponse embeds the local SVG directly.
    <img
      alt=""
      src={loadIllustration(icon)}
      width={size}
      height={size}
      style={{
        borderRadius: Math.round(size * 0.24),
        background: "linear-gradient(white 35%, whitesmoke)",
        boxShadow: `0 0 0 1px ${foreground}20, 0 3px 5px -1px ${foreground}15, 0 13px 24px -8px ${foreground}25`,
      }}
    />
  );
}

function TileRow({ edge }: { edge: "top" | "bottom" }) {
  const icons = edge === "top" ? topRow : bottomRow;

  return (
    <div style={{ display: "flex", position: "absolute", [edge]: 32, gap: 12 }}>
      {icons.map((icon) => (
        <Tile key={icon} icon={icon} />
      ))}
    </div>
  );
}

function TileFan() {
  const tiles = [
    { icon: "calendar", size: 96, left: 6, top: 44, angle: -16 },
    { icon: "finance", size: 96, left: 348, top: 44, angle: 16 },
    { icon: "analytics", size: 108, left: 85, top: 12, angle: -8 },
    { icon: "mail", size: 108, left: 257, top: 12, angle: 8 },
    { icon: "default", size: 116, left: 167, top: 0, angle: 0 },
  ] as const;

  return (
    <div style={{ display: "flex", position: "absolute", top: 62, width: 450, height: 155 }}>
      {tiles.map(({ icon, size, left, top, angle }) => (
        <div key={icon} style={{ display: "flex", position: "absolute", left, top, transform: `rotate(${angle}deg)` }}>
          <Tile icon={icon} size={size} />
        </div>
      ))}
    </div>
  );
}

function TechnologyBadges({ top }: { top: number }) {
  return (
    <div
      style={{
        display: "flex",
        position: "absolute",
        top,
        gap: 14,
        fontSize: 22,
        fontWeight: 500,
        letterSpacing: -0.9,
      }}
    >
      {technologies.map(({ icon, color }) => (
        <div
          key={icon.slug}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "0 16px",
            height: 52,
            borderRadius: 14,
            border: `1px solid ${toHex(colors.neutral[200])}`,
            boxShadow: `0 2px 4px ${foreground}0a`,
          }}
        >
          {icon === siTanstack ? (
            <div style={{ display: "flex", padding: "2px 5px", background: toHex(colors.amber[300]), borderRadius: 4 }}>
              <svg aria-hidden="true" width={14} height={20} viewBox="5.5 2.5 13 18" fill={color}>
                <path fillRule="evenodd" d={`M0 0H24V24H0Z ${icon.path}`} />
              </svg>
            </div>
          ) : (
            <svg aria-hidden="true" width={24} height={24} viewBox="0 0 24 24" fill={color}>
              <path d={icon.path} />
            </svg>
          )}
          {icon.title}
        </div>
      ))}
    </div>
  );
}

export function createHomepageImage(platform: "openGraph" | "twitter", size: { width: number; height: number }) {
  const twitter = platform === "twitter";
  const logo = twitter ? 102 : 99;

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        flexDirection: "column",
        alignItems: "center",
        background: "white",
        color: foreground,
        fontFamily: "Geist",
        lineHeight: 1,
        whiteSpace: "nowrap",
      }}
    >
      {twitter ? <TileFan /> : <TileRow edge="top" />}
      <div
        style={{
          display: "flex",
          position: "absolute",
          top: twitter ? 232 : 166,
          alignItems: "center",
          gap: 24,
          fontSize: twitter ? 126 : 122,
          fontWeight: 600,
          letterSpacing: "-0.055em",
        }}
      >
        <AppLogo width={logo} height={logo} />
        {APP_CONFIG.name}
      </div>
      <div
        style={{
          position: "absolute",
          top: twitter ? 373 : 309,
          fontSize: 42,
          color: toHex(colors.neutral[600]),
          letterSpacing: -1.25,
        }}
      >
        {homepageSubtitle}
      </div>
      <TechnologyBadges top={twitter ? 480 : 403} />
      {!twitter && <TileRow edge="bottom" />}
    </div>,
    { ...size, fonts },
  );
}
