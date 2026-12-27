import { type ReactNode, useId } from "react";

import { cn } from "cn";

import { type FontKey, fontRegistry } from "@/lib/fonts/registry";
import type { SidebarVariant } from "@/lib/preferences/layout";
import { THEME_PRESET_OPTIONS, type ThemePreset } from "@/lib/preferences/theme";

function PreferenceObject({ angle, children }: { angle: number; children: ReactNode }) {
  return (
    <svg aria-hidden viewBox="0 0 192 192" className="size-full drop-shadow-lg" focusable="false">
      <g transform={`rotate(${angle} 96 96)`}>{children}</g>
    </svg>
  );
}

function swatchPath(width: number, left: number, right: number) {
  return `M${left} 0 H${width - right} A${right} ${right} 0 0 1 ${width} ${right}
    V${108 - right} A${right} ${right} 0 0 1 ${width - right} 108
    H${left} A${left} ${left} 0 0 1 0 ${108 - left}
    V${left} A${left} ${left} 0 0 1 ${left} 0 Z`;
}

export function ThemeSwatches({ preset }: { preset: ThemePreset }) {
  const id = useId();
  const active = THEME_PRESET_OPTIONS.findIndex(({ value }) => value === preset);
  // Keep the selected color under the ring on the right.
  const swatches = [...THEME_PRESET_OPTIONS.slice(active + 1), ...THEME_PRESET_OPTIONS.slice(0, active + 1)];
  const step = 142 / swatches.length;
  const width = step - 4;
  // The stroke center sits 7 units inside the tray's 27-unit corner radius.
  const outerRadius = Math.min(20, width - 4);

  return (
    <PreferenceObject angle={-11}>
      <defs>
        <linearGradient id={`${id}-gloss`} x2="55%" y2="100%">
          <stop stopColor="white" stopOpacity=".4" />
          <stop offset=".5" stopColor="white" stopOpacity="0" />
          <stop offset="1" stopOpacity=".14" />
        </linearGradient>
        <linearGradient id={`${id}-edge`} x2="20%" y2="100%">
          <stop stopColor="white" stopOpacity=".75" />
          <stop offset=".3" stopColor="white" stopOpacity=".16" />
          <stop offset="1" stopOpacity=".15" />
        </linearGradient>
      </defs>
      <rect x="20" y="38" width="152" height="122" rx="27" className="fill-stone-400" />
      <rect x="20" y="36" width="152" height="122" rx="27" className="fill-stone-300" />
      <rect x="20" y="33" width="152" height="122" rx="27" className="fill-stone-50 stroke-black/10" />
      {swatches.map(({ primary, value }, index) => {
        const left = index === 0 ? outerRadius : 4;
        const right = index === swatches.length - 1 ? outerRadius : 4;
        const path = swatchPath(width, left, right);

        return (
          <g key={value} transform={`translate(${27 + index * step} 40)`} strokeWidth="2">
            <path d={path} fill={primary.light} stroke={primary.light} />
            <path d={path} fill={`url(#${id}-gloss)`} stroke={`url(#${id}-edge)`} />
          </g>
        );
      })}
      <circle cx={167 - step / 2} cy="129" r="7.5" fill="none" stroke="white" strokeWidth="2.5" />
    </PreferenceObject>
  );
}

export function FontSample({ font }: { font: FontKey }) {
  const id = useId();

  return (
    <PreferenceObject angle={9}>
      <defs>
        <linearGradient id={`${id}-base`}>
          <stop stopColor="currentColor" className="text-stone-400" />
          <stop offset=".14" stopColor="currentColor" className="text-stone-300" />
          <stop offset=".8" stopColor="currentColor" className="text-stone-400" />
          <stop offset="1" stopColor="currentColor" className="text-stone-500" />
        </linearGradient>
        <radialGradient id={`${id}-key`} cx="50%" cy="100%" r="110%">
          <stop stopColor="white" />
          <stop offset="1" stopColor="currentColor" className="text-stone-200" />
        </radialGradient>
      </defs>
      <rect x="32" y="47" width="128" height="110" rx="22" className="fill-stone-500" />
      <rect x="32" y="45" width="128" height="110" rx="22" fill={`url(#${id}-base)`} />
      <rect x="32" y="39" width="128" height="110" rx="22" className="fill-stone-300" />
      <rect x="32" y="35" width="128" height="110" rx="22" className="fill-stone-50 stroke-stone-300" />
      <rect x="39" y="42" width="114" height="96" rx="16" fill={`url(#${id}-key)`} className="stroke-black/5" />
      <text
        x="94"
        y="110"
        textAnchor="middle"
        fontSize="57"
        fontWeight="550"
        letterSpacing="-3"
        className={cn("fill-neutral-800", fontRegistry[font].font.className)}
      >
        Aa
      </text>
    </PreferenceObject>
  );
}

export function SidebarDiagram({ variant }: { variant: SidebarVariant }) {
  const id = useId();
  const inset = variant === "inset";
  const floating = variant === "floating";
  const rail = `url(#${id}-rail)`;

  return (
    <PreferenceObject angle={-7}>
      <defs>
        <linearGradient id={`${id}-rail`} x2="85%" y2="100%">
          <stop stopColor="currentColor" className="text-indigo-400" />
          <stop offset="1" stopColor="currentColor" className="text-indigo-700" />
        </linearGradient>
      </defs>
      <rect x="23" y="39" width="146" height="122" rx="18" className="fill-zinc-400" />
      <rect x="23" y="36" width="146" height="122" rx="18" className="fill-zinc-300" />
      <rect x="23" y="31" width="146" height="122" rx="18" className="fill-zinc-100 stroke-black/10" />
      {floating && <rect x="40" y="53" width="38" height="87" rx="9" className="fill-indigo-950/20" />}
      <rect
        x={floating ? 38 : 28}
        y={floating ? 48 : 36}
        width={floating ? 38 : inset ? 136 : 48}
        height={floating ? 87 : 112}
        rx={floating ? 9 : 13}
        fill={rail}
        className="stroke-white/30"
      />
      {inset && <rect x="76" y="44" width="80" height="96" rx="8" className="fill-zinc-100" />}
      <g transform={floating ? "translate(46 56) scale(.8)" : "translate(38 47)"} fill="white">
        <circle cx="5" cy="5" r="5" />
        <rect y="19" width="26" height="4" rx="2" />
        <rect y="31" width="26" height="4" rx="2" opacity=".6" />
        <rect y="43" width="17" height="4" rx="2" opacity=".6" />
        <rect y="86" width="24" height="4" rx="2" opacity=".6" />
      </g>
      <g transform={inset ? "translate(86 56) scale(.9 .86)" : "translate(87 47)"}>
        <rect width="40" height="6" rx="3" className="fill-zinc-500" />
        <rect y="17" width="65" height="46" rx="6" className="fill-indigo-100 stroke-indigo-200" />
        <rect y="74" width="65" height="6" rx="3" className="fill-zinc-300" />
        <rect y="86" width="49" height="6" rx="3" className="fill-zinc-300" />
      </g>
    </PreferenceObject>
  );
}
