import { Heart } from "lucide-react";

import { Button } from "@/components/ui/button";

export function SponsorSection() {
  return (
    <section aria-labelledby="sponsor" className="flex flex-col items-center gap-6 py-16 text-center sm:py-20 lg:py-24">
      <h2
        id="sponsor"
        className="flex scroll-mt-24 items-center justify-center gap-[0.26em] text-[clamp(2rem,7.6vw,2.75rem)] leading-[1.09] font-[652] tracking-[-0.045em]"
      >
        Your{" "}
        <span className="border-foreground/25 bg-muted/50 relative -rotate-4 rounded-[0.32em] border-2 border-dashed px-[0.28em] pt-[0.02em] pb-[0.12em] text-[0.9em] font-bold italic">
          logo
          <Heart
            aria-hidden
            className="text-background absolute -top-[0.32em] -right-[0.32em] size-[0.62em] rotate-16 fill-rose-500"
            strokeWidth={2.5}
          />
        </span>{" "}
        here
      </h2>
      <p className="text-muted-foreground text-base/relaxed sm:text-lg/relaxed">
        The demo says I made $1,250. <span className="inline-block">My bank disagrees.</span>
        <span className="block text-balance">Sponsor Studio Admin and I’ll feature your logo on this page.</span>
      </p>
      <Button
        asChild
        variant="outline"
        size="lg"
        className="bg-muted/50 gap-2 tracking-[-0.01em] shadow-xs has-data-[icon=inline-start]:pl-2.5"
      >
        <a href="https://github.com/sponsors/arhamkhnz" target="_blank" rel="noreferrer">
          <Heart aria-hidden data-icon="inline-start" className="text-pink-500" strokeWidth={2.25} />
          Sponsor this project
        </a>
      </Button>
    </section>
  );
}
