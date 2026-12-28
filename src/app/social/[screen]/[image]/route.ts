import { notFound } from "next/navigation";

import { createScreenImage } from "../../screen-image";
import { imageSizes, screenCards } from "../../screen-metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return screenCards.flatMap(({ icon }) => Object.keys(imageSizes).map((image) => ({ screen: icon, image })));
}

export async function GET(_request: Request, { params }: RouteContext<"/social/[screen]/[image]">) {
  const { screen, image } = await params;
  const card = screenCards.find(({ icon }) => icon === screen);
  if (!card || (image !== "og.png" && image !== "x.png")) notFound();

  return createScreenImage(card, imageSizes[image]);
}
