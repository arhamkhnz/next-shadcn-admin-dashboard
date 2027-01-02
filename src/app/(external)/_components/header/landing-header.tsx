import { AppLogo } from "@/components/app-logo";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { getEventProps } from "@/lib/analytics";

import { GitHubStarButton } from "./github-star-button";
import { LandingThemeSwitcher } from "./landing-theme-switcher";
import { MobileNavigation } from "./mobile-navigation";
import { StickyHeader } from "./sticky-header";

const navigation = [
  { href: "#screens", label: "Screens" },
  { href: "#customize", label: "Customize" },
  {
    href: "#editions",
    label: "Editions",
    ...getEventProps("Explore Editions Clicked", { source: "Landing Page - Header" }),
  },
  { href: "#faq", label: "FAQ" },
];

export function LandingHeader() {
  return (
    <StickyHeader>
      <div className="mx-auto grid w-full max-w-[clamp(70rem,75vw,81rem)] grid-cols-12 gap-x-4 px-4 sm:gap-x-5 sm:px-5">
        <a
          className="col-span-6 inline-flex items-center gap-2 justify-self-start text-lg font-semibold tracking-tight whitespace-nowrap sm:text-xl md:col-span-4"
          href="#top"
        >
          <AppLogo className="size-5 sm:size-6" />
          <span className="max-[20rem]:sr-only">Studio Admin</span>
        </a>
        <NavigationMenu
          aria-label="Main"
          viewport={false}
          className="col-span-4 w-max justify-self-center max-md:hidden"
        >
          <NavigationMenuList className="gap-2 lg:gap-4">
            {navigation.map(({ label, ...linkProps }) => (
              <NavigationMenuItem key={linkProps.href}>
                <NavigationMenuLink
                  {...linkProps}
                  className="text-muted-foreground hover:text-foreground focus:text-foreground font-medium transition-colors hover:bg-transparent focus:bg-transparent max-lg:px-1.5 lg:text-[0.9375rem]"
                >
                  {label}
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>
        <div className="col-span-6 flex items-center gap-2 justify-self-end md:col-span-4">
          <GitHubStarButton />
          <LandingThemeSwitcher />
          <MobileNavigation items={navigation} />
        </div>
      </div>
    </StickyHeader>
  );
}
