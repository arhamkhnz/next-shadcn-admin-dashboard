import type { MetadataRoute } from "next";

import { APP_CONFIG } from "@/config/app-config";
import { screens } from "@/config/screen";

const PUBLIC_ROUTES = ["/", ...screens.map(({ href }) => href)];

export default function sitemap(): MetadataRoute.Sitemap {
  return PUBLIC_ROUTES.map((route) => ({
    url: new URL(route, APP_CONFIG.url).href,
  }));
}
