import { ScreenLauncher } from "./screen-launcher";

export function ScreenGallery() {
  return (
    <section id="screens" aria-labelledby="screens-title" className="py-16 sm:py-20 lg:py-24">
      <ScreenLauncher />
    </section>
  );
}
