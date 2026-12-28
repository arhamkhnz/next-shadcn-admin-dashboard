import { imageSizes, screenCards } from "../../app/social/screen-metadata";
import { loadIllustration } from "./illustration";
import { createScreenImage } from "./screen-image";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Run npm run generate:social after changing screens or artwork and commit the updated PNGs.
async function generateSocialImages() {
  const formats = Object.entries(imageSizes);

  for (const card of screenCards) {
    const directory = join("public", "social", card.icon);
    mkdirSync(directory, { recursive: true });
    const illustration = loadIllustration(card.icon);

    for (const [file, size] of formats) {
      const image = createScreenImage(card, illustration, size);
      writeFileSync(join(directory, file), Buffer.from(await image.arrayBuffer()));
    }
  }

  console.log(`Generated ${screenCards.length * formats.length} social images in public/social`);
}

generateSocialImages().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
