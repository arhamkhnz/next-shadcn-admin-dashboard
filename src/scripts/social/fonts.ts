import { readFileSync } from "node:fs";

function geist(style: string) {
  return readFileSync(require.resolve(`geist/fonts/geist-sans/Geist-${style}.ttf`));
}

export const fonts = [
  { name: "Geist", data: geist("Regular"), weight: 400 as const },
  { name: "Geist", data: geist("Medium"), weight: 500 as const },
  { name: "Geist", data: geist("SemiBold"), weight: 600 as const },
];
