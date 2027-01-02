import packageJson from "../../package.json";

const currentYear = new Date().getFullYear();

export const APP_CONFIG = {
  name: "Studio Admin",
  repository: "https://github.com/arhamkhnz/next-shadcn-admin-dashboard",
  // Set to false to disable screen guides globally. The dashboard header keeps the Editions menu.
  showScreenGuide: true as boolean,
  version: packageJson.version,
  copyright: `© ${currentYear}, Studio Admin.`,
};
