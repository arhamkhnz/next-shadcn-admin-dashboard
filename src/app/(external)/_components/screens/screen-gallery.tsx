import { ScreenLauncher } from "./screen-launcher";

export function ScreenGallery() {
  return (
    <section
      id="screens"
      aria-labelledby="screens-title"
      className="flex flex-col gap-10 py-16 sm:gap-14 sm:py-20 lg:gap-20 lg:py-24"
    >
      <ScreenLauncher />
    </section>
  );
}
