import { StarIcon } from "lucide-react";
import { siGithub } from "simple-icons";

import { SimpleIcon } from "@/components/simple-icon";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { APP_CONFIG } from "@/config/app-config";
import { getEventProps } from "@/lib/analytics";

async function getGitHubStarCount(): Promise<number | null> {
  try {
    const { pathname } = new URL(APP_CONFIG.repository);
    // Default fetch behavior snapshots the count when Next.js prerenders the static homepage at build time.
    const response = await fetch(`https://api.github.com/repos${pathname}/stargazers/count`, {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "arhamkhnz-studio-admin",
        "X-GitHub-Api-Version": "2026-03-10",
      },
      signal: AbortSignal.timeout(5000),
    });

    if (!response.ok) return null;

    const { count }: { count?: unknown } = await response.json();
    return typeof count === "number" && Number.isSafeInteger(count) && count >= 0 ? count : null;
  } catch {
    return null;
  }
}

function formatStarCount(count: number) {
  // GitHub's Primer counter rounds six-digit counts to whole thousands.
  const maximumFractionDigits = count >= 100_000 && count < 1_000_000 ? 0 : 1;
  return count.toLocaleString("en-US", { notation: "compact", maximumFractionDigits }).toLowerCase();
}

export async function GitHubStarButton() {
  const starCount = await getGitHubStarCount();
  const exactCount =
    starCount === null ? undefined : `${starCount.toLocaleString("en-US")} ${starCount === 1 ? "star" : "stars"}`;
  const label = `Star ${APP_CONFIG.name} on GitHub`;

  return (
    <Button
      asChild
      variant="outline"
      size="lg"
      className="gap-2 tracking-[-0.01em] has-data-[icon=inline-start]:pl-2.5 max-[360px]:w-9"
    >
      <a
        href={APP_CONFIG.repository}
        target="_blank"
        rel="noreferrer"
        aria-label={exactCount ? `${label}, ${exactCount}` : label}
        title={exactCount}
        {...getEventProps("GitHub Clicked", { source: "Landing Page - Header" })}
      >
        <SimpleIcon icon={siGithub} aria-hidden data-icon="inline-start" className="fill-current" />
        <span className="hidden sm:inline">GitHub</span>
        {starCount !== null && (
          <>
            <Separator orientation="vertical" className="mx-0.5 hidden h-4 data-vertical:self-center sm:block" />
            <span className="hidden items-center gap-1 tabular-nums min-[360px]:inline-flex">
              <StarIcon aria-hidden data-icon="inline-start" className="text-muted-foreground hidden sm:block" />
              {formatStarCount(starCount)}
            </span>
          </>
        )}
      </a>
    </Button>
  );
}
