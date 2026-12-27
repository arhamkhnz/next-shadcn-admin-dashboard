import { Settings } from "lucide-react";

import { fontOptions } from "@/lib/fonts/registry";
import { SIDEBAR_VARIANT_VALUES } from "@/lib/preferences/layout";
import { THEME_PRESET_OPTIONS } from "@/lib/preferences/theme";

import { DashboardCustomizer } from "./dashboard-customizer";

export function CustomizationSection() {
  return (
    <section aria-labelledby="customization-title" className="flex flex-col gap-9 py-16 sm:gap-12 sm:py-20 lg:py-24">
      <div className="flex flex-col items-center gap-4 text-center">
        <h2
          id="customization-title"
          className="flex scroll-mt-12 items-center justify-center gap-[0.26em] text-[clamp(2rem,7.6vw,2.75rem)] leading-[1.09] font-[652] tracking-[-0.045em]"
        >
          Make it{" "}
          <span
            aria-hidden
            className="bg-primary text-primary-foreground grid size-[0.92em] place-items-center rounded-[24%] shadow-sm"
          >
            <Settings className="size-[0.6em]" />
          </span>{" "}
          yours
        </h2>
        <p className="text-muted-foreground leading-relaxed text-balance sm:text-lg">
          Choose from {THEME_PRESET_OPTIONS.length} themes, {fontOptions.length} fonts, {SIDEBAR_VARIANT_VALUES.length}{" "}
          sidebar styles &amp; more.
        </p>
      </div>
      <DashboardCustomizer />
    </section>
  );
}
