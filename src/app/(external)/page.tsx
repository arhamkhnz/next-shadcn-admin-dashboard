import type { Metadata } from "next";

import { Separator } from "@/components/ui/separator";
import { APP_CONFIG } from "@/config/app-config";

import { ContactSection } from "./_components/contact-section";
import { CustomizationSection } from "./_components/customization/customization-section";
import { EditionPicker } from "./_components/editions/edition-picker";
import { FAQ } from "./_components/faq";
import { LandingFooter } from "./_components/footer/landing-footer";
import { LandingHeader } from "./_components/header/landing-header";
import { HeroSection } from "./_components/hero/hero-section";
import { DashboardPreview } from "./_components/preview/dashboard-preview";
import { ScreenGallery } from "./_components/screens/screen-gallery";
import { SponsorSection } from "./_components/sponsor-section";
import { TechStack } from "./_components/tech-stack";

export const metadata: Metadata = {
  title: APP_CONFIG.meta.title,
  description: APP_CONFIG.meta.description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: APP_CONFIG.name,
    locale: "en_US",
    url: "/",
    title: APP_CONFIG.meta.title,
    description: APP_CONFIG.meta.description,
  },
};

export default function LandingPage() {
  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${APP_CONFIG.url}/#website`,
        name: APP_CONFIG.name,
        description: APP_CONFIG.meta.description,
        url: new URL("/", APP_CONFIG.url).href,
        inLanguage: "en",
      },
      {
        "@type": "SoftwareSourceCode",
        "@id": `${APP_CONFIG.url}/#source-code`,
        name: APP_CONFIG.name,
        description: APP_CONFIG.meta.description,
        url: new URL("/", APP_CONFIG.url).href,
        codeRepository: APP_CONFIG.repository,
        license: `${APP_CONFIG.repository}/blob/main/LICENSE`,
        programmingLanguage: "TypeScript",
        runtimePlatform: "Next.js, React",
        isPartOf: { "@id": `${APP_CONFIG.url}/#website` },
        author: {
          "@type": "Person",
          name: "Arham Khan",
          url: "https://github.com/arhamkhnz",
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
        <main className="grid grid-cols-12 *:col-span-full">
          <HeroSection />
          <DashboardPreview />
          <TechStack />
          <Separator />
          <ScreenGallery />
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
