import type { Metadata } from "next";

import { APP_CONFIG } from "../../config/app-config";
import { type ScreenIconName, screenCount, screenGroups } from "../(external)/_components/screens/screen-groups";

export const imageSizes = {
  "og.png": { width: 1200, height: 630 },
  "x.png": { width: 1200, height: 600 },
};

const homepageImageAlt =
  `Studio Admin — ${screenCount} open-source dashboard screens. 4 editions. ` +
  "Badges for Next.js, TanStack, React, TypeScript, Tailwind CSS, and shadcn/ui.";

function socialImage(file: keyof typeof imageSizes, url: string, alt: string) {
  return { ...imageSizes[file], url, type: "image/png", alt };
}

export const socialMetadata = {
  openGraph: {
    type: "website",
    siteName: APP_CONFIG.name,
    locale: "en_US",
    // Next.js resolves "./" against the current page path.
    url: "./",
    images: [socialImage("og.png", "/opengraph-image.png", homepageImageAlt)],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@arhamkhnz",
    images: [socialImage("x.png", "/twitter-image.png", homepageImageAlt)],
  },
} satisfies Metadata;

type Headline = [
  before: string,
  after: string,
  fontSize: number,
  accent: "blue" | "violet" | "emerald" | "rose" | "orange" | "zinc",
];

// Split at the illustration. Sizes use Geist SemiBold advances to fit the full row within 1060px.
const headlines = {
  default: ["Business", "Dashboard", 100, "blue"],
  crm: ["CRM", "Dashboard", 122, "violet"],
  finance: ["Finance", "Dashboard", 106, "emerald"],
  analytics: ["Analytics", "Dashboard", 99, "blue"],
  productivity: ["Productivity", "Dashboard", 89, "emerald"],
  ecommerce: ["E-commerce", "Dashboard", 87, "blue"],
  academy: ["Teacher", "Dashboard", 105, "orange"],
  logistics: ["Logistics", "Dashboard", 100, "emerald"],
  infrastructure: ["Infrastructure", "Dashboard", 83, "zinc"],
  "file-manager": ["File", "Manager", 140, "blue"],
  "patient-monitoring": ["Patient", "Monitoring", 109, "rose"],
  crypto: ["Crypto", "Portfolio", 123, "emerald"],
  "health-fitness": ["Health & Fitness", "Dashboard", 76, "orange"],
  pos: ["Point of", "Sale", 140, "rose"],
  hr: ["HR", "Dashboard", 135, "violet"],
  products: ["Product", "Catalog", 121, "blue"],
  mail: ["Email", "Inbox", 140, "blue"],
  chat: ["Customer", "Support Chat", 88, "blue"],
  calendar: ["Event", "Calendar", 128, "rose"],
  kanban: ["Kanban", "Board", 137, "violet"],
  tasks: ["Task", "Manager", 136, "violet"],
  invoice: ["Invoice", "Generator", 113, "orange"],
  profile: ["Employee", "Profile", 118, "orange"],
  users: ["User", "Directory", 134, "blue"],
  roles: ["Roles &", "Permissions", 102, "violet"],
  "login-split": ["Split-screen", "Login", 111, "blue"],
  "login-branded": ["Branded", "Login", 134, "zinc"],
  "signup-split": ["Split-screen", "Signup", 104, "blue"],
  "signup-branded": ["Branded", "Signup", 124, "violet"],
} satisfies Record<ScreenIconName, Headline>;

type Screen = (typeof screenGroups)[number]["screens"][number];

export const screenCards = screenGroups
  .flatMap<Screen>(({ screens }) => screens)
  .map(({ href, icon }) => {
    const [before, after, fontSize, accent] = headlines[icon];
    return { href, icon, before, after, fontSize, accent };
  });

export type ScreenCard = (typeof screenCards)[number];

type ScreenMetadata = {
  title: string;
  description: string;
  canonical: ScreenCard["href"];
};

export function createScreenMetadata({ title, description, canonical }: ScreenMetadata): Metadata {
  const card = screenCards.find(({ href }) => href === canonical);
  if (!card) throw new Error(`Missing social image for ${canonical}`);

  const alt = `${APP_CONFIG.name} — ${card.before} ${card.after} with shadcn/ui`;
  const image = (file: keyof typeof imageSizes) => socialImage(file, `/social/${card.icon}/${file}`, alt);

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: { ...socialMetadata.openGraph, url: canonical, images: [image("og.png")] },
    twitter: { ...socialMetadata.twitter, images: [image("x.png")] },
  };
}
