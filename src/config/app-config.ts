import packageJson from "../../package.json";

const appName = "Studio Admin";
const currentYear = new Date().getFullYear();

export const APP_CONFIG = {
  name: appName,
  url: "https://studio-admin.arhamkhnz.com",
  repository: "https://github.com/arhamkhnz/next-shadcn-admin-dashboard",
  // Set to false to disable screen guides globally. The dashboard header keeps the Editions menu.
  showScreenGuide: true as boolean,
  version: packageJson.version,
  copyright: `© ${currentYear}, ${appName}.`,
  meta: {
    title: `Free shadcn/ui Admin Dashboard Template | ${appName}`,
    description: (screenCount: number) =>
      `A free, open-source admin dashboard with ${screenCount} ready-to-use screens for Next.js and TanStack Start. ` +
      "Choose from five editions and make it yours.",
  },
};
