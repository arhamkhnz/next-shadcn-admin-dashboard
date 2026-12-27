import { ArrowUpRight } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { APP_CONFIG } from "@/config/app-config";
import { rootUser } from "@/data/users";
import { getInitials } from "@/lib/utils";

const contactCopy = "text-muted-foreground text-base/relaxed text-balance sm:text-lg/relaxed";
const contactLink =
  "text-foreground decoration-border hover:decoration-foreground font-medium whitespace-nowrap underline underline-offset-4";

export function ContactSection() {
  return (
    <section aria-labelledby="contact" className="flex flex-col items-center gap-6 py-16 text-center sm:py-20 lg:py-24">
      <div className="flex flex-col items-center gap-4">
        <h2
          id="contact"
          className="flex scroll-mt-12 items-center justify-center gap-[0.26em] text-[clamp(2rem,7.6vw,2.75rem)] leading-[1.09] font-[652] tracking-[-0.045em]"
        >
          Let’s{" "}
          <Avatar
            aria-hidden
            className="size-[0.92em] rounded-[24%] shadow-sm *:rounded-[inherit] after:rounded-[inherit]"
          >
            <AvatarImage src={rootUser.avatar} alt="" loading="lazy" />
            <AvatarFallback className="tracking-normal">{getInitials(rootUser.name)}</AvatarFallback>
          </Avatar>{" "}
          talk
        </h2>
        <p className={contactCopy}>
          Want to work together?{" "}
          <a href="mailto:md.arhamkhan09@gmail.com" className={contactLink}>
            Email me
          </a>{" "}
          or{" "}
          <a href="https://x.com/arhamkhnz" target="_blank" rel="noreferrer" className={contactLink}>
            reach out on X
          </a>
          .
          <br />
          For more ways to connect,{" "}
          <a href="https://arhamkhnz.com/#contact" target="_blank" rel="noreferrer" className={contactLink}>
            visit my portfolio
          </a>
          .
        </p>
      </div>
      <p className={contactCopy}>
        <span className="block sm:inline">Have a screen or feature in mind?</span>{" "}
        <a href={`${APP_CONFIG.repository}/issues/new`} target="_blank" rel="noreferrer" className={contactLink}>
          Open a GitHub issue
          <ArrowUpRight aria-hidden className="ml-0.5 inline size-[1em]" />
        </a>
      </p>
    </section>
  );
}
