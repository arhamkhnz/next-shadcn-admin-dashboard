/**
 * This optional script generates the dark dashboard image in Studio Admin's README.
 * Run `npm run generate:preview` with the dev server running, or pass a Studio Admin URL after `--`.
 *
 * If you don't need to regenerate the image, you can delete this file and the `generate:preview`
 * entry in package.json. The app and its build work independently of this script.
 */

import { APP_CONFIG } from "../config/app-config";
import { execFile } from "node:child_process";
import { once } from "node:events";
import { copyFile, mkdtemp, readFile, rm } from "node:fs/promises";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { promisify } from "node:util";

const output = "media/default/default-dark.webp";
const startHelp = 'Run "npm run dev" in this project, then retry "npm run generate:preview" in another terminal.';
const browsers: Partial<Record<NodeJS.Platform, string>> = {
  darwin: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  win32: join(process.env.PROGRAMFILES ?? "C:\\Program Files", "Google", "Chrome", "Application", "chrome.exe"),
};
const chrome = process.env.CHROME_PATH ?? browsers[process.platform] ?? "google-chrome";

async function findDevServer() {
  // Next.js records the port it actually bound in this checkout's dev lock.
  let site: URL | undefined;
  try {
    const lock = await readFile(".next/dev/lock", "utf8");
    const { appUrl, pid }: { appUrl: string; pid: number } = JSON.parse(lock);
    if (!Number.isSafeInteger(pid) || pid <= 0) return undefined;
    site = new URL(appUrl);
    process.kill(pid, 0); // Check for a stale lock without sending a signal.
  } catch (error) {
    // EPERM means the process exists but belongs to another user.
    if ((error as NodeJS.ErrnoException).code !== "EPERM") return undefined;
  }
  return site;
}

function renderPreview(html: string) {
  // Parse the server-rendered page without running the app or copying its dashboard markup into this script.
  return `<!doctype html>
    <html class="dark" data-theme-mode="dark" data-font="geist">
    <head><meta charset="utf-8"></head>
    <body>
      <div id="frame" data-landing-page></div>
      <script>
        const source = new DOMParser().parseFromString(${JSON.stringify(html).replaceAll("<", "\\u003c")}, "text/html");
        document.head.append(...source.querySelectorAll('link[rel="stylesheet"], style'));
        document.body.className = source.body.className;
        const preview = source.querySelector("[data-landing-dashboard-preview]");
        for (const image of preview.querySelectorAll("img")) {
          image.loading = "eager";
          image.onerror = () => image.remove();
        }
        document.getElementById("frame").append(preview);
      </script>
      <style>
        body { background: transparent; }
        #frame {
          height: 100vh;
          padding: 64px 0 0 96px;
          overflow: hidden;
          border-radius: var(--radius-3xl);
          background:
            radial-gradient(ellipse 80% 78% at 78% -14%,
              var(--foreground) 18%, var(--muted-foreground) 51%, transparent 96%),
            linear-gradient(var(--card), var(--color-black));
        }
        #preview {
          border: 0;
          border-radius: var(--radius-xl) 0 0;
          box-shadow: 0 16px 80px color-mix(in srgb, var(--color-black) 60%, transparent);
        }
        #preview > div { aspect-ratio: 1824 / 1016; }
      </style>
    </body></html>`;
}

async function generatePreview() {
  const url = process.argv[2];
  const site = url ? new URL(url) : await findDevServer();
  if (!site) throw new Error(`No running Studio Admin dev server found. ${startHelp}`);

  const response = await fetch(site, {
    redirect: url ? "follow" : "error",
    signal: AbortSignal.timeout(30000),
  }).catch(() => {
    const help = url ? "Check the URL and make sure the server is running." : startHelp;
    throw new Error(`Could not reach ${site}. ${help}`);
  });
  if (!response.ok) throw new Error(`Could not load ${site} (HTTP ${response.status}). Check the server logs.`);
  const page = await response.text();
  const matchesProject = page.includes(`"codeRepository":"${APP_CONFIG.repository}"`);
  if (!matchesProject || !page.includes("data-landing-dashboard-preview")) {
    throw new Error(`Couldn't find this project's Studio Admin preview at ${site}. Check the server URL.`);
  }
  const html = renderPreview(page);

  // Serve the frame and Next.js assets from the same origin so the browser can load the dashboard fonts.
  let assetError: string | undefined;
  const server = createServer((request, res) => {
    const path = request.url ?? "/";
    if (path === "/") return res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" }).end(html);
    if (!path.startsWith("/_next/static/")) return res.writeHead(404).end();

    fetch(new URL(path, site))
      .then(async (asset) => {
        if (!asset.ok) throw new Error(`HTTP ${asset.status}`);
        const buffer = await asset.arrayBuffer();
        res.setHeader("Content-Type", asset.headers.get("content-type") ?? "application/octet-stream");
        res.end(Buffer.from(buffer));
      })
      .catch((error: unknown) => {
        assetError = `Could not load ${path} (${error})`;
        res.writeHead(502).end();
      });
  });

  const temp = await mkdtemp(join(tmpdir(), "studio-admin-preview-"));
  try {
    server.listen(0, "127.0.0.1");
    await once(server, "listening");
    const address = server.address();
    if (!address || typeof address === "string") throw new Error("Could not start preview server");

    const screenshot = join(temp, "preview.webp");
    await promisify(execFile)(
      chrome,
      [
        "--headless",
        "--no-first-run",
        "--hide-scrollbars",
        // Keep the desktop layout and capture it at 2× for a 3840 × 2160 image.
        "--window-size=1920,1080",
        "--force-device-scale-factor=2",
        "--default-background-color=00000000",
        `--user-data-dir=${join(temp, "profile")}`,
        `--screenshot=${screenshot}`,
        `http://127.0.0.1:${address.port}`,
      ],
      { timeout: 30000 },
    );
    if (assetError) throw new Error(assetError);
    await copyFile(screenshot, output);
    console.log(`Generated ${output} from ${site}`);
  } finally {
    server.close();
    await rm(temp, { recursive: true, force: true, maxRetries: 3 });
  }
}

generatePreview().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
