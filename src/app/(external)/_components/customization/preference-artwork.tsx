import type { ComponentProps } from "react";

import { type FontKey, fontRegistry } from "@/lib/fonts/registry";
import type { SidebarVariant } from "@/lib/preferences/layout";
import { type ResolvedThemeMode, THEME_PRESET_OPTIONS, type ThemePreset } from "@/lib/preferences/theme";

function PreferenceArtwork(props: ComponentProps<"use">) {
  return (
    <svg aria-hidden viewBox="0 0 192 192" className="size-full drop-shadow-lg" focusable="false">
      <use {...props} />
    </svg>
  );
}

export function ThemeSwatches({ preset, mode }: { preset: ThemePreset; mode: ResolvedThemeMode }) {
  const active = THEME_PRESET_OPTIONS.findIndex(({ value }) => value === preset);
  // Swatch zero is the selected color under the ring on the right.
  const colors = Object.fromEntries(
    THEME_PRESET_OPTIONS.map((_, offset) => [
      `--swatch-${offset}`,
      THEME_PRESET_OPTIONS.at(active - offset)?.primary[mode],
    ]),
  );

  return <PreferenceArtwork href="/preference-illustrations/theme-swatches.svg#swatches" style={colors} />;
}

export function FontSample({ font }: { font: FontKey }) {
  return (
    <PreferenceArtwork
      href="/preference-illustrations/font-sample.svg#sample"
      className={fontRegistry[font].font.className}
    />
  );
}

export function SidebarDiagram({ variant }: { variant: SidebarVariant }) {
  return <PreferenceArtwork href={`/preference-illustrations/sidebar-diagram.svg#${variant}`} />;
}
