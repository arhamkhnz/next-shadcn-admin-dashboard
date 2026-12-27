import { ArrowUp } from "lucide-react";
import { siGithub, siX } from "simple-icons";

import { AppLogo } from "@/components/app-logo";
import { SimpleIcon } from "@/components/simple-icon";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const footerLink = "text-foreground font-medium underline-offset-4 hover:underline";

export function LandingFooter() {
  return (
    <footer className="flex flex-col items-center justify-between gap-2 py-5 text-sm/6 min-[32rem]:flex-row sm:py-6">
      <div className="flex items-center gap-2 sm:gap-2.5">
        <AppLogo className="size-5 shrink-0" />
        <p className="text-muted-foreground">
          Built by{" "}
          <a className={footerLink} href="https://arhamkhnz.com" target="_blank" rel="noreferrer">
            @arhamkhnz
          </a>
          .
        </p>
      </div>
      <div className="text-muted-foreground flex items-center gap-1">
        <p className="mr-1">
          Analytics by{" "}
          <a className={footerLink} href="https://kobbe.io" target="_blank" rel="noreferrer">
            Kobbe.io
          </a>
        </p>
        <Separator orientation="vertical" className="mx-1 h-4 data-vertical:self-center" />
        <Button asChild variant="ghost" size="icon">
          <a
            href="https://github.com/arhamkhnz"
            target="_blank"
            rel="noreferrer"
            aria-label="Visit @arhamkhnz on GitHub"
          >
            <SimpleIcon icon={siGithub} aria-hidden className="size-4.5 fill-current" />
          </a>
        </Button>
        <Button asChild variant="ghost" size="icon">
          <a href="https://x.com/arhamkhnz" target="_blank" rel="noreferrer" aria-label="Visit @arhamkhnz on X">
            <SimpleIcon icon={siX} aria-hidden className="size-4 fill-current" />
          </a>
        </Button>
        <Separator orientation="vertical" className="mx-1 h-4 data-vertical:self-center" />
        <Button asChild variant="ghost" size="icon">
          <a href="#top" aria-label="Back to top">
            <ArrowUp aria-hidden />
          </a>
        </Button>
      </div>
    </footer>
  );
}
