import packageJson from "../../package.json";

const appName = "Studio Admin";
const currentYear = new Date().getFullYear();

export const APP_CONFIG = {
  name: appName,
  repository: "https://github.com/arhamkhnz/next-shadcn-admin-dashboard",
  // Set to false to disable screen guides globally. The dashboard header keeps the Editions menu.
  showScreenGuide: true as boolean,
  version: packageJson.version,
  copyright: `© ${currentYear}, ${appName}.`,
  meta: {
    title: appName,
    description: "An open-source admin dashboard template built with Next.js, TypeScript, Tailwind CSS, and shadcn/ui.",
  },
};
