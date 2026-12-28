import type { ScreenIconName } from "@/app/(external)/_components/screens/screen-groups";

const illustrations = import.meta.glob<string>("/public/screen-illustrations/*.svg", {
  eager: true,
  import: "default",
  query: "?social",
});

function channel(linear: number) {
  const value = linear <= 0.0031308 ? 12.92 * linear : 1.055 * linear ** (1 / 2.4) - 0.055;
  return Math.round(255 * Math.max(0, Math.min(1, value)))
    .toString(16)
    .padStart(2, "0");
}

// The OG renderer needs sRGB. Keep the actual light palette in the launcher SVGs.
// Conversion matrices: https://bottosson.github.io/posts/oklab/
export function toHex(color: string) {
  const match = /^oklch\(([\d.]+)(%?) ([\d.]+) ([\d.]+|none)\)$/.exec(color);
  if (!match) return color;

  const lightness = Number(match[1]) / (match[2] ? 100 : 1);
  const hue = ((match[4] === "none" ? 0 : Number(match[4])) * Math.PI) / 180;
  const a = Number(match[3]) * Math.cos(hue);
  const b = Number(match[3]) * Math.sin(hue);
  const l = (lightness + 0.39633778 * a + 0.21580376 * b) ** 3;
  const m = (lightness - 0.10556135 * a - 0.06385417 * b) ** 3;
  const s = (lightness - 0.08948418 * a - 1.29148555 * b) ** 3;

  const red = channel(4.07674166 * l - 3.30771159 * m + 0.23096993 * s);
  const green = channel(-1.268438 * l + 2.6097574 * m - 0.3413194 * s);
  const blue = channel(-0.00419609 * l - 0.70341861 * m + 1.7076147 * s);
  return `#${red}${green}${blue}`;
}

export function loadIllustration(icon: ScreenIconName) {
  const svg = illustrations[`/public/screen-illustrations/${icon}.svg`];
  if (!svg) throw new Error(`Missing illustration for ${icon}`);
  const light = svg.match(/:root\s*\{([^}]+)\}/)?.[1] ?? "";
  const colors = new Map<string, string>();
  for (const [, name, value] of light.matchAll(/(--[\w-]+):\s*([^;]+);/g)) {
    colors.set(name, toHex(value.trim()));
  }

  const source = svg.replace(/<style>[\s\S]*?<\/style>/, "").replace(/var\((--[\w-]+)\)/g, (_, name: string) => {
    const color = colors.get(name);
    if (!color) throw new Error(`Missing ${name} in ${icon}.svg`);
    return color;
  });

  return `data:image/svg+xml;base64,${Buffer.from(source).toString("base64")}`;
}
