import Link from "next/link";

import { ArrowDown, ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { screenCount } from "@/config/screen";
import { getEventProps } from "@/lib/analytics";

import { HeroHeading } from "./hero-heading";

const actionClassName = `h-11 grow gap-2 leading-5 font-[550] tracking-[-0.01em]
  transition-[background-color,color,border-color,box-shadow,translate] has-data-[icon=inline-end]:px-3
  min-[26rem]:text-base min-[26rem]:has-data-[icon=inline-end]:px-4 md:h-12 md:has-data-[icon=inline-end]:px-5`;

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-title"
      className="flex flex-col items-center gap-6 pt-[clamp(3rem,8svh,5rem)] pb-[clamp(2.5rem,7svh,4rem)] text-center md:gap-8 md:pt-[clamp(3rem,10svh,7rem)] md:pb-[clamp(3rem,9svh,6rem)]"
    >
      <hgroup className="flex w-full flex-col items-center gap-5 md:gap-6">
        <HeroHeading />
        <p className="text-muted-foreground max-w-[min(25rem,100vw-2.5rem)] text-[clamp(1rem,3.5vw,1.25rem)] leading-[1.4] font-[425] tracking-[-0.008em] text-balance md:max-w-116">
          {screenCount} open-source shadcn/ui screens. Start with one or use them all.
        </p>
      </hgroup>
      <div className="flex flex-wrap gap-2 md:gap-3">
        <Button asChild size="lg" className={actionClassName}>
          <Link
            href="/dashboard/default"
            prefetch={false}
            aria-label="Open demo with Next.js and Radix UI"
            {...getEventProps("Demo Clicked", { source: "Landing Page - Hero" })}
          >
            Open demo
            <ArrowUpRight aria-hidden data-icon="inline-end" strokeWidth={2.5} />
          </Link>
        </Button>
        <Button asChild size="lg" variant="secondary" className={actionClassName}>
          <a href="#editions" {...getEventProps("Explore Editions Clicked", { source: "Landing Page - Hero" })}>
            Choose your edition
            <ArrowDown aria-hidden data-icon="inline-end" strokeWidth={2.5} />
          </a>
        </Button>
      </div>
    </section>
  );
}
