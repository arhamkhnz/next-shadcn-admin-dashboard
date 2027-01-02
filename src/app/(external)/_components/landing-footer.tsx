import { ArrowUp } from "lucide-react";
import { siGithub, siX } from "simple-icons";

import { AppLogo } from "@/components/app-logo";
import { SimpleIcon } from "@/components/simple-icon";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { getEventProps } from "@/lib/analytics";

export function LandingFooter() {
  return (
    <footer className="flex flex-col items-center justify-between gap-2 py-5 text-sm leading-6 sm:flex-row sm:py-6">
      <div className="flex items-center gap-2 sm:gap-2.5">
        <AppLogo className="size-5 shrink-0" />
        <p className="text-muted-foreground">
          Built by{" "}
          <a
            className="text-foreground font-medium underline-offset-4 hover:underline"
            href="https://arhamkhnz.com"
            target="_blank"
            rel="noopener"
            {...getEventProps("Contact Clicked", { source: "Landing Page - Footer", channel: "Portfolio" })}
          >
            @arhamkhnz
          </a>
          .
        </p>
      </div>
      <div className="text-muted-foreground flex items-center gap-2">
        <p className="mr-1">
          Analytics by{" "}
          <a
            className="text-foreground font-medium underline-offset-4 hover:underline"
            href="https://kobbe.io"
            target="_blank"
            rel="noreferrer"
          >
            Kobbe.io
          </a>
        </p>
        <Separator orientation="vertical" className="h-4 data-vertical:self-center" />
        <div className="flex gap-1">
          <Button asChild variant="ghost" size="icon">
            <a
              href="https://github.com/arhamkhnz"
              target="_blank"
              rel="noreferrer"
              aria-label="Visit @arhamkhnz on GitHub"
              {...getEventProps("Contact Clicked", { source: "Landing Page - Footer", channel: "GitHub" })}
            >
              <SimpleIcon icon={siGithub} aria-hidden className="size-4.5 fill-current" />
            </a>
          </Button>
          <Button asChild variant="ghost" size="icon">
            <a
              href="https://x.com/arhamkhnz"
              target="_blank"
              rel="noreferrer"
              aria-label="Visit @arhamkhnz on X"
              {...getEventProps("Contact Clicked", { source: "Landing Page - Footer", channel: "X" })}
            >
              <SimpleIcon icon={siX} aria-hidden className="size-4 fill-current" />
            </a>
          </Button>
        </div>
        <Separator orientation="vertical" className="h-4 data-vertical:self-center" />
        <Button asChild variant="ghost" size="icon">
          <a href="#top" aria-label="Back to top">
            <ArrowUp aria-hidden />
          </a>
        </Button>
      </div>
    </footer>
  );
}
