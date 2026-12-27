import type { Metadata, ResolvingMetadata } from "next";

import { Separator } from "@/components/ui/separator";
import { APP_CONFIG } from "@/config/app-config";

import { ContactSection } from "./_components/contact-section";
import { CustomizationSection } from "./_components/customization/customization-section";
import { EditionPicker } from "./_components/editions/edition-picker";
import { FAQ } from "./_components/faq";
import { LandingHeader } from "./_components/header/landing-header";
import { HeroSection } from "./_components/hero/hero-section";
import { LandingFooter } from "./_components/landing-footer";
import { DashboardPreview } from "./_components/preview/dashboard-preview";
import { screenCount } from "./_components/screens/screen-groups";
import { ScreenLauncher } from "./_components/screens/screen-launcher";
import { SponsorSection } from "./_components/sponsor-section";
import { TechStack } from "./_components/tech-stack";

export async function generateMetadata(_: PageProps<"/">, parent: ResolvingMetadata): Promise<Metadata> {
  const { twitter } = await parent;

  return {
    alternates: { canonical: "/" },
    twitter: {
      ...twitter,
      title: "Studio Admin — Open-Source shadcn/ui Dashboard",
      description: `${screenCount} ready-to-use screens for Next.js and TanStack Start. Start with one or use them all.`,
    },
  };
}

export default function LandingPage() {
  const homepageUrl = new URL("/", APP_CONFIG.url).href;
  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${homepageUrl}#website`,
        name: APP_CONFIG.name,
        description: APP_CONFIG.meta.description(screenCount),
        url: homepageUrl,
        inLanguage: "en",
      },
      {
        "@type": "SoftwareSourceCode",
        "@id": `${homepageUrl}#source-code`,
        name: APP_CONFIG.name,
        description:
          "Studio Admin is an open-source admin dashboard template built with Next.js, shadcn/ui, Radix UI, " +
          "TypeScript, and Tailwind CSS.",
        url: homepageUrl,
        codeRepository: APP_CONFIG.repository,
        license: `${APP_CONFIG.repository}/blob/main/LICENSE`,
        programmingLanguage: "TypeScript",
        runtimePlatform: "Next.js, React",
        isPartOf: { "@id": `${homepageUrl}#website` },
        author: {
          "@type": "Person",
          name: "Arham Khan",
          alternateName: "arhamkhnz",
          url: "https://arhamkhnz.com",
          sameAs: ["https://github.com/arhamkhnz", "https://x.com/arhamkhnz"],
        },
      },
    ],
  };

  return (
    <div id="top" className="bg-background text-foreground min-h-screen" data-landing-page>
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD uses app configuration with HTML-sensitive characters escaped.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <LandingHeader />
      <div className="mx-auto max-w-[clamp(70rem,75vw,81rem)] px-4 sm:px-5">
        <main className="grid grid-cols-1">
          <HeroSection />
          <DashboardPreview />
          <TechStack />
          <Separator />
          <section
            aria-labelledby="screens"
            className="flex flex-col gap-10 py-16 sm:gap-14 sm:py-20 lg:gap-20 lg:py-24"
          >
            <ScreenLauncher />
          </section>
          <Separator />
          <CustomizationSection />
          <Separator />
          <EditionPicker />
          <Separator />
          <FAQ />
          <Separator />
          <ContactSection />
          <Separator />
          <SponsorSection />
        </main>
        <Separator />
        <LandingFooter />
      </div>
    </div>
  );
}
