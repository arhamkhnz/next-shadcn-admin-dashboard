"use client";

import { type CSSProperties, type ReactNode, useState } from "react";

import { cn } from "cn";

import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { fontOptions, fontRegistry } from "@/lib/fonts/registry";
import { SIDEBAR_VARIANT_OPTIONS } from "@/lib/preferences/layout";
import { PREFERENCE_DEFAULTS, parsePreference } from "@/lib/preferences/preferences-config";
import { THEME_PRESET_OPTIONS } from "@/lib/preferences/theme";

import { FontSample, SidebarDiagram, ThemeSwatches } from "./preference-artwork";

type PreferenceSelectProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  artwork: ReactNode;
  options: readonly { value: string; label: ReactNode }[];
};

function PreferenceSelect({ label, value, onChange, artwork, options }: PreferenceSelectProps) {
  // Radix fills an empty SelectValue only after hydration.
  const selected = options.find((option) => option.value === value);

  return (
    <div className="group/choice before:bg-border relative isolate grid min-w-0 grid-cols-[42%_minmax(0,1fr)] items-center gap-x-4 gap-y-1.5 py-2.5 before:absolute before:inset-x-0 before:top-0 before:h-px first:before:hidden sm:grid-cols-1 sm:justify-items-center sm:gap-y-3 sm:px-3 sm:pt-0 sm:pb-5 sm:before:inset-y-[19%] sm:before:h-auto sm:before:w-px">
      <div className="pointer-events-none row-span-2 size-28 justify-self-center motion-safe:transition-transform motion-safe:ease-out sm:row-span-1 sm:size-40 lg:size-48 motion-safe:lg:group-hover/choice:scale-105 motion-safe:lg:group-has-data-open/choice:scale-105">
        {artwork}
      </div>
      <h3 className="self-end text-lg font-semibold tracking-tight lg:text-xl">{label}</h3>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger
          aria-label={label}
          size="sm"
          className="w-40 max-w-full cursor-pointer self-start text-xs after:absolute after:inset-0"
        >
          <SelectValue>{selected?.label}</SelectValue>
        </SelectTrigger>
        <SelectContent
          data-landing-overlay
          position="popper"
          collisionPadding={12}
          className="max-h-[min(18rem,var(--radix-select-content-available-height))] data-closed:animate-none!"
        >
          <SelectGroup>
            {options.map((option) => (
              <SelectItem key={option.value} value={option.value} className="text-xs">
                {option.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
}

const presets = THEME_PRESET_OPTIONS.map(({ label, value, primary }) => ({
  value,
  label: (
    <>
      <span
        aria-hidden
        className="size-2.5 rounded-full bg-(--preset-light) dark:bg-(--preset-dark)"
        style={{ "--preset-light": primary.light, "--preset-dark": primary.dark } as CSSProperties}
      />
      {label}
    </>
  ),
}));

const fonts = fontOptions.map(({ key, label }) => ({
  value: key,
  label: <span className={cn("truncate", fontRegistry[key].font.className)}>{label}</span>,
}));

export function DashboardCustomizer() {
  const [preset, setPreset] = useState(PREFERENCE_DEFAULTS.theme_preset);
  const [font, setFont] = useState(PREFERENCE_DEFAULTS.font);
  const [sidebar, setSidebar] = useState(PREFERENCE_DEFAULTS.sidebar_variant);

  return (
    <div className="grid sm:grid-cols-3">
      <PreferenceSelect
        label="Theme"
        value={preset}
        options={presets}
        onChange={(value) => setPreset(parsePreference("theme_preset", value))}
        artwork={<ThemeSwatches preset={preset} />}
      />
      <PreferenceSelect
        label="Font"
        value={font}
        options={fonts}
        onChange={(value) => setFont(parsePreference("font", value))}
        artwork={<FontSample font={font} />}
      />
      <PreferenceSelect
        label="Sidebar style"
        value={sidebar}
        options={SIDEBAR_VARIANT_OPTIONS}
        onChange={(value) => setSidebar(parsePreference("sidebar_variant", value))}
        artwork={<SidebarDiagram variant={sidebar} />}
      />
    </div>
  );
}
