import type { CSSProperties, ReactNode } from "react";

import { type FontKey, fontRegistry } from "@/lib/fonts/registry";
import type { SidebarVariant } from "@/lib/preferences/layout";
import { THEME_PRESET_OPTIONS, type ThemePreset } from "@/lib/preferences/theme";

function PreferenceArtwork({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return (
    <svg aria-hidden viewBox="0 0 192 192" className="size-full drop-shadow-lg" focusable="false" style={style}>
      {children}
    </svg>
  );
}

export function ThemeSwatches({ preset }: { preset: ThemePreset }) {
  const active = THEME_PRESET_OPTIONS.findIndex(({ value }) => value === preset);
  const colors: Record<string, string> = {};

  // Swatch zero is the selected color under the ring on the right.
  for (const offset of THEME_PRESET_OPTIONS.keys()) {
    const primary = THEME_PRESET_OPTIONS.at(active - offset)?.primary;
    if (!primary) continue;

    colors[`--swatch-${offset}`] = primary.light;
    colors[`--swatch-dark-${offset}`] = primary.dark;
  }

  return (
    <PreferenceArtwork style={colors}>
      <use
        href="/preference-illustrations/theme-swatches.svg#swatches"
        className="dark:[--swatch-0:var(--swatch-dark-0)] dark:[--swatch-1:var(--swatch-dark-1)] dark:[--swatch-2:var(--swatch-dark-2)] dark:[--swatch-3:var(--swatch-dark-3)]"
      />
    </PreferenceArtwork>
  );
}

export function FontSample({ font }: { font: FontKey }) {
  return (
    <PreferenceArtwork>
      <use href="/preference-illustrations/font-sample.svg#sample" className={fontRegistry[font].font.className} />
    </PreferenceArtwork>
  );
}

export function SidebarDiagram({ variant }: { variant: SidebarVariant }) {
  return (
    <PreferenceArtwork>
      <use href={`/preference-illustrations/sidebar-diagram.svg#${variant}`} />
    </PreferenceArtwork>
  );
}
