import { ArrowUpRight } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { APP_CONFIG } from "@/config/app-config";
import { rootUser } from "@/data/users";
import { getEventProps } from "@/lib/analytics";
import { getInitials } from "@/lib/utils";

import { SectionHeading } from "./section-heading";

const contactLink =
  "text-foreground decoration-border hover:decoration-foreground font-medium whitespace-nowrap underline underline-offset-4";

export function ContactSection() {
  return (
    <section aria-labelledby="contact" className="flex flex-col items-center gap-6 py-16 text-center sm:py-20 lg:py-24">
      <div className="flex flex-col items-center gap-4">
        <SectionHeading id="contact">
          Let’s{" "}
          <Avatar
            aria-hidden
            className="size-[0.92em] rounded-[24%] shadow-sm *:rounded-[inherit] after:rounded-[inherit]"
          >
            <AvatarImage src={rootUser.avatar} alt="" loading="lazy" />
            <AvatarFallback className="tracking-normal">{getInitials(rootUser.name)}</AvatarFallback>
          </Avatar>{" "}
          talk
        </SectionHeading>
        <p className="text-muted-foreground leading-relaxed text-balance sm:text-lg">
          Want to work together?{" "}
          <a
            href="mailto:md.arhamkhan09@gmail.com"
            className={contactLink}
            {...getEventProps("Contact Clicked", { source: "Landing Page - Contact", channel: "Email" })}
          >
            Email me
          </a>{" "}
          or{" "}
          <a
            href="https://x.com/arhamkhnz"
            target="_blank"
            rel="noreferrer"
            className={contactLink}
            {...getEventProps("Contact Clicked", { source: "Landing Page - Contact", channel: "X" })}
          >
            reach out on X
          </a>
          .
          <br />
          For more ways to connect,{" "}
          <a
            href="https://arhamkhnz.com/#contact"
            target="_blank"
            rel="noreferrer"
            className={contactLink}
            {...getEventProps("Contact Clicked", { source: "Landing Page - Contact", channel: "Portfolio" })}
          >
            visit my portfolio
          </a>
          .
        </p>
      </div>
      <p className="text-muted-foreground leading-relaxed text-balance sm:text-lg">
        <span className="block sm:inline">Have a screen or feature in mind?</span>{" "}
        <a
          href={`${APP_CONFIG.repository}/issues/new`}
          target="_blank"
          rel="noreferrer"
          className={contactLink}
          {...getEventProps("GitHub Issue Clicked", { source: "Landing Page - Contact" })}
        >
          Open a GitHub issue
          <ArrowUpRight aria-hidden size="1em" className="ml-0.5 inline" />
        </a>
      </p>
    </section>
  );
}
