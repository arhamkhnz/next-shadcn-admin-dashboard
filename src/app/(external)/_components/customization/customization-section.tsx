import Link from "next/link";

import { ArrowUpRight, Settings } from "lucide-react";

import { Button } from "@/components/ui/button";
import { getEventProps } from "@/lib/analytics";
import { fontOptions } from "@/lib/fonts/registry";
import { SIDEBAR_VARIANT_VALUES } from "@/lib/preferences/layout";
import { THEME_PRESET_OPTIONS } from "@/lib/preferences/theme";

import { SectionHeading, SectionIcon } from "../section-heading";
import { DashboardCustomizer } from "./dashboard-customizer";

export function CustomizationSection() {
  return (
    <section aria-labelledby="customize" className="flex flex-col gap-9 py-16 sm:gap-12 sm:py-20 lg:py-24">
      <div className="flex flex-col items-center gap-4 text-center">
        <SectionHeading id="customize">
          Make it{" "}
          <SectionIcon>
            <Settings />
          </SectionIcon>{" "}
          yours
        </SectionHeading>
        <p className="text-muted-foreground leading-relaxed text-balance sm:text-lg">
          Choose from {THEME_PRESET_OPTIONS.length} themes, {fontOptions.length} fonts, {SIDEBAR_VARIANT_VALUES.length}{" "}
          sidebar styles &amp; more.
        </p>
      </div>
      <DashboardCustomizer />
      <Button
        asChild
        size="lg"
        className="h-11 gap-2 self-center px-4 text-[0.9375rem] leading-5 font-[550] tracking-[-0.01em]"
      >
        <Link
          href="/dashboard/default"
          prefetch={false}
          {...getEventProps("Demo Clicked", { source: "Landing Page - Customization" })}
        >
          Customize in demo
          <ArrowUpRight aria-hidden data-icon="inline-end" />
        </Link>
      </Button>
    </section>
  );
}
