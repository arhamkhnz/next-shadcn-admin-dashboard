import type { ReactNode } from "react";

import type { Metadata } from "next";

import { screenCount } from "@/app/(external)/_components/screens/screen-groups";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { APP_CONFIG } from "@/config/app-config";
import { fontVars } from "@/lib/fonts/registry";
import { PREFERENCE_DEFAULTS } from "@/lib/preferences/preferences-config";
import { ThemeBootScript } from "@/scripts/theme-boot";
import { PreferencesStoreProvider } from "@/stores/preferences/preferences-provider";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(APP_CONFIG.url),
  applicationName: APP_CONFIG.name,
  authors: [{ name: "Arham Khan", url: "https://github.com/arhamkhnz" }],
  title: {
    default: APP_CONFIG.meta.title,
    template: `%s | ${APP_CONFIG.name}`,
  },
  description: APP_CONFIG.meta.description(screenCount),
  robots: { "max-image-preview": "large" },
  openGraph: {
    type: "website",
    siteName: APP_CONFIG.name,
    locale: "en_US",
    // Next.js resolves "./" against the current page path.
    url: "./",
  },
  twitter: {
    card: "summary_large_image",
    creator: "@arhamkhnz",
  },
};

const kobbeToken = process.env.NEXT_PUBLIC_KOBBE_TOKEN?.trim();
const gaId = process.env.NEXT_PUBLIC_GA_ID?.trim();

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  const { theme_mode, theme_preset, content_layout, navbar_style, sidebar_variant, sidebar_collapsible, font } =
    PREFERENCE_DEFAULTS;
  return (
    <html
      lang="en"
      data-theme-mode={theme_mode}
      data-theme-preset={theme_preset}
      data-content-layout={content_layout}
      data-navbar-style={navbar_style}
      data-sidebar-variant={sidebar_variant}
      data-sidebar-collapsible={sidebar_collapsible}
      data-font={font}
      suppressHydrationWarning
    >
      <head>
        {/* Kobbe tracker */}
        {kobbeToken && <script src="https://app.kobbe.io/tracker.js" data-token={kobbeToken} defer />}
        {/* Google tag (gtag.js) */}
        {gaId && (
          <>
            <script async src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`} />
            <script
              data-ga-id={gaId}
              // biome-ignore lint/security/noDangerouslySetInnerHtml: static Google tag initialization
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', document.currentScript.dataset.gaId);
                `,
              }}
            />
          </>
        )}
        {/* Applies theme and layout preferences on load to avoid flicker and unnecessary server rerenders. */}
        <ThemeBootScript />
      </head>
      <body className={`${fontVars} min-h-screen antialiased`}>
        <TooltipProvider>
          <PreferencesStoreProvider initialValues={PREFERENCE_DEFAULTS}>
            {children}
            <Toaster />
          </PreferencesStoreProvider>
        </TooltipProvider>
      </body>
    </html>
  );
}
