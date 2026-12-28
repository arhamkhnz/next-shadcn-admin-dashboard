import { ImageResponse } from "next/og";

import { siShadcnui } from "simple-icons";
import colors from "tailwindcss/colors";

import { AppLogo } from "@/components/app-logo";
import { APP_CONFIG } from "@/config/app-config";

import { loadIllustration, toHex } from "./illustration";
import type { ScreenCard } from "./screen-metadata";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

const fontDir = join(process.cwd(), "node_modules/geist/dist/fonts/geist-sans");
const geistMedium = readFile(join(fontDir, "Geist-Medium.ttf"));
const geistSemiBold = readFile(join(fontDir, "Geist-SemiBold.ttf"));
const foreground = toHex(colors.neutral[950]);

function Guides({ size, accent }: { size: number; accent: string }) {
  const left = 900 - size / 2;
  const top = 190 - size / 2;

  return (
    <svg
      aria-hidden="true"
      width={1800}
      height={380}
      viewBox="0 0 1800 380"
      style={{ position: "absolute", left: -left, top: -top }}
      fill="none"
    >
      <defs>
        <linearGradient id="horizontal" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1800" y2="0">
          <stop stopColor={accent} stopOpacity="0" />
          <stop offset="0.5" stopColor={accent} stopOpacity="0.35" />
          <stop offset="1" stopColor={accent} stopOpacity="0" />
        </linearGradient>
        <linearGradient id="vertical" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="380">
          <stop stopColor={accent} stopOpacity="0" />
          <stop offset="0.5" stopColor={accent} stopOpacity="0.45" />
          <stop offset="1" stopColor={accent} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`M0 ${top}h1800 M0 ${top + size}h1800`} stroke="url(#horizontal)" />
      <path d={`M${left} 0v380 M${left + size} 0v380`} stroke="url(#vertical)" />
      {[left, left + size].map((x) =>
        [top, top + size].map((y) => (
          <path
            key={`${x}-${y}`}
            d={`M${x - 9} ${y}h18 M${x} ${y - 9}v18`}
            stroke={accent}
            strokeOpacity="0.7"
            strokeWidth="1.5"
          />
        )),
      )}
    </svg>
  );
}

export async function createScreenImage(card: ScreenCard, size: { width: number; height: number }) {
  const { before, after, fontSize, icon } = card;
  const [src, medium, semiBold] = await Promise.all([loadIllustration(icon), geistMedium, geistSemiBold]);
  const accent = toHex(colors[card.accent][500]);
  const tile = Math.round(fontSize * 1.13);
  const radius = Math.round(tile * 0.24);
  const gap = Math.round(fontSize * 0.29);

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "white",
        color: foreground,
        fontFamily: "Geist",
        fontWeight: 600,
        lineHeight: 1,
        whiteSpace: "nowrap",
      }}
    >
      <div
        style={{
          display: "flex",
          position: "absolute",
          top: "12%",
          alignItems: "center",
          gap: 15,
          fontSize: 40,
          letterSpacing: -2,
        }}
      >
        <AppLogo width={40} height={40} />
        {APP_CONFIG.name}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap, fontSize, letterSpacing: "-0.051em" }}>
        <span>{before}</span>
        <div style={{ display: "flex", position: "relative", width: tile, height: tile }}>
          <Guides size={tile} accent={accent} />
          {/* biome-ignore lint/performance/noImgElement: ImageResponse embeds the local SVG directly. */}
          <img
            alt=""
            src={src}
            width={tile}
            height={tile}
            style={{
              borderRadius: radius,
              background: "linear-gradient(white 35%, whitesmoke)",
              boxShadow: `0 0 0 1px ${foreground}20, 0 3px 5px -1px ${foreground}15, 0 13px 24px -8px ${accent}50`,
            }}
          />
        </div>
        <span>{after}</span>
      </div>
      <div
        style={{
          display: "flex",
          position: "absolute",
          bottom: "12%",
          alignItems: "center",
          gap: 11,
          fontSize: 34,
          fontWeight: 500,
          letterSpacing: -1.4,
        }}
      >
        <svg aria-hidden="true" width={32} height={32} viewBox="0 0 24 24" fill="currentColor">
          <path d={siShadcnui.path} />
        </svg>
        shadcn/ui
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: "Geist", data: medium, weight: 500 },
        { name: "Geist", data: semiBold, weight: 600 },
      ],
    },
  );
}
