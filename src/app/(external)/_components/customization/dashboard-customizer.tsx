"use client";

import { type ReactNode, useState } from "react";

import Link from "next/link";

import { cn } from "cn";
import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { fontOptions, fontRegistry } from "@/lib/fonts/registry";
import { PREFERENCE_DEFAULTS, parsePreference } from "@/lib/preferences/preferences-config";
import { THEME_PRESET_OPTIONS } from "@/lib/preferences/theme";
import { usePreferencesStore } from "@/stores/preferences/preferences-provider";

import { FontSample, SidebarDiagram, ThemeSwatches } from "./preference-artwork";

const sidebarStyles = [
  ["inset", "Inset"],
  ["sidebar", "Sidebar"],
  ["floating", "Floating"],
] as const;

type PreferenceSelectProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  artwork: ReactNode;
  children: ReactNode;
};

function PreferenceSelect({ label, value, onChange, artwork, children }: PreferenceSelectProps) {
  return (
    <div className="group/choice before:bg-border relative isolate grid min-w-0 grid-cols-[42%_minmax(0,1fr)] items-center gap-x-4 gap-y-1.5 py-2.5 before:absolute before:inset-x-0 before:top-0 before:h-px first:before:hidden sm:grid-cols-1 sm:justify-items-center sm:gap-y-3 sm:px-3 sm:pt-0 sm:pb-5 sm:before:inset-y-[19%] sm:before:h-auto sm:before:w-px">
      <div
        aria-hidden
        className="pointer-events-none row-span-2 size-28 justify-self-center motion-safe:transition-transform motion-safe:ease-out sm:row-span-1 sm:size-40 lg:size-48 motion-safe:lg:group-hover/choice:scale-105 motion-safe:lg:group-has-data-[state=open]/choice:scale-105"
      >
        {artwork}
      </div>
      <h3 className="self-end text-lg font-semibold tracking-tight lg:text-xl">{label}</h3>
      <div className="w-40 max-w-full self-start">
        <Select value={value} onValueChange={onChange}>
          <SelectTrigger
            aria-label={label}
            size="sm"
            className="w-full cursor-pointer text-xs after:absolute after:inset-0"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent
            data-landing-overlay
            position="popper"
            collisionPadding={12}
            className="max-h-[min(18rem,var(--radix-select-content-available-height))] data-closed:animate-none!"
          >
            <SelectGroup>{children}</SelectGroup>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}

export function DashboardCustomizer() {
  const pageMode = usePreferencesStore((state) => state.resolvedThemeMode);
  const [preset, setPreset] = useState(PREFERENCE_DEFAULTS.theme_preset);
  const [font, setFont] = useState(PREFERENCE_DEFAULTS.font);
  const [sidebar, setSidebar] = useState(PREFERENCE_DEFAULTS.sidebar_variant);

  const presets = THEME_PRESET_OPTIONS.map(({ label, value, primary }) => (
    <SelectItem key={value} value={value} className="text-xs">
      <span aria-hidden className="size-2.5 rounded-full" style={{ backgroundColor: primary[pageMode] }} />
      {label}
    </SelectItem>
  ));

  const fonts = fontOptions.map(({ key, label }) => (
    <SelectItem key={key} value={key} className="text-xs">
      <span className={cn("truncate", fontRegistry[key].font.className)}>{label}</span>
    </SelectItem>
  ));

  return (
    <>
      <div className="grid sm:grid-cols-3">
        <PreferenceSelect
          label="Theme"
          value={preset}
          onChange={(value) => setPreset(parsePreference("theme_preset", value))}
          artwork={<ThemeSwatches preset={preset} />}
        >
          {presets}
        </PreferenceSelect>
        <PreferenceSelect
          label="Font"
          value={font}
          onChange={(value) => setFont(parsePreference("font", value))}
          artwork={<FontSample font={font} />}
        >
          {fonts}
        </PreferenceSelect>
        <PreferenceSelect
          label="Sidebar style"
          value={sidebar}
          onChange={(value) => setSidebar(parsePreference("sidebar_variant", value))}
          artwork={<SidebarDiagram variant={sidebar} />}
        >
          {sidebarStyles.map(([value, text]) => (
            <SelectItem key={value} value={value} className="text-xs">
              {text}
            </SelectItem>
          ))}
        </PreferenceSelect>
      </div>
      <Button
        asChild
        size="lg"
        className="h-11 gap-2 self-center px-4 text-[0.9375rem]/5 font-[550] tracking-[-0.01em]"
      >
        <Link href="/dashboard/default" prefetch={false}>
          Customize in demo
          <ArrowUpRight aria-hidden data-icon="inline-end" />
        </Link>
      </Button>
    </>
  );
}
