import { Heart } from "lucide-react";

import { Button } from "@/components/ui/button";
import { getEventProps } from "@/lib/analytics";

export function SponsorSection() {
  return (
    <section aria-labelledby="sponsor" className="flex flex-col items-center gap-6 py-16 text-center sm:py-20 lg:py-24">
      <h2
        id="sponsor"
        className="flex scroll-mt-24 items-center justify-center gap-2 text-4xl leading-none font-semibold tracking-tighter sm:gap-3 sm:text-5xl"
      >
        Your{" "}
        <span className="border-foreground/25 bg-muted/50 relative -rotate-4 rounded-lg border-2 border-dashed px-2 pt-px pb-1 text-3xl leading-8 font-bold italic sm:rounded-xl sm:px-3.5 sm:text-4xl sm:leading-11">
          logo
          <Heart
            aria-hidden
            className="text-background absolute top-0 right-0 size-4.5 translate-x-1/2 -translate-y-1/2 rotate-16 fill-rose-500 sm:size-6"
            strokeWidth={2.5}
          />
        </span>{" "}
        here
      </h2>
      <p className="text-muted-foreground leading-relaxed sm:text-lg">
        The demo says I made $1,250. <span className="inline-block">My bank disagrees.</span>
        <span className="block text-balance">Sponsor Studio Admin and I’ll feature your logo on this page.</span>
      </p>
      <Button
        asChild
        variant="outline"
        size="lg"
        className="bg-muted/50 gap-2 tracking-[-0.01em] shadow-xs has-data-[icon=inline-start]:pl-2.5"
      >
        <a
          href="https://github.com/sponsors/arhamkhnz"
          target="_blank"
          rel="noreferrer"
          {...getEventProps("Sponsor Clicked", { source: "Landing Page - Sponsor" })}
        >
          <Heart aria-hidden data-icon="inline-start" className="text-pink-500" strokeWidth={2.25} />
          Sponsor this project
        </a>
      </Button>
    </section>
  );
}
