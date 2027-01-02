import { imageSizes, screenCards, socialMetadata } from "../../app/social/screen-metadata";
import { createHomepageImage } from "./homepage-image";
import { loadIllustration } from "./illustration";
import { createScreenImage } from "./screen-image";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Run npm run generate:social after changing screens or artwork and commit the updated PNGs.
async function generateSocialImages() {
  const formats = Object.entries(imageSizes);
  const platforms = ["openGraph", "twitter"] as const;

  for (const platform of platforms) {
    const { url, width, height } = socialMetadata[platform].images[0];
    const image = createHomepageImage(platform, { width, height });
    writeFileSync(join("public", url), Buffer.from(await image.arrayBuffer()));
  }

  for (const card of screenCards) {
    const directory = join("public", "social", card.icon);
    mkdirSync(directory, { recursive: true });
    const illustration = loadIllustration(card.icon);

    for (const [file, size] of formats) {
      const image = createScreenImage(card, illustration, size);
      writeFileSync(join(directory, file), Buffer.from(await image.arrayBuffer()));
    }
  }

  console.log(`Generated ${platforms.length} homepage and ${screenCards.length * formats.length} screen images`);
}

generateSocialImages().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
