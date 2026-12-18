import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { build as esbuild } from "esbuild";
import { GITHUB_BLOB_MAIN, renderMarkdownDoc } from "./markdown.js";
import { renderLayout } from "../src/templates/layout.js";
import { renderHomePage } from "../src/templates/home.js";
import { renderFeaturesPage } from "../src/templates/features.js";
import { renderInstallPage } from "../src/templates/install.js";
import { renderDocsPage } from "../src/templates/docs.js";
import { renderNotFoundPage } from "../src/templates/notfound.js";
import { FEATURE_PARTIALS, INSTALL_PARTIALS } from "../src/templates/partials.js";

const ROOT = path.resolve(import.meta.dirname, "..");
const DIST = path.join(ROOT, "dist");
const PUBLIC = path.join(ROOT, "public");
const DOCS_BASE_URL =
  "https://raw.githubusercontent.com/Psykoterapiforeningen/SMaxPlus/main/docs/user";

function writeOutput(relPath: string, content: string): void {
  const fullPath = path.join(DIST, relPath);
  mkdirSync(path.dirname(fullPath), { recursive: true });
  writeFileSync(fullPath, content, "utf8");
}

async function fetchDocMarkdown(filename: string): Promise<string> {
  const localDir = process.env.SMAXPLUS_DOCS_DIR;
  if (localDir) {
    const localPath = path.join(localDir, filename);
    if (!existsSync(localPath)) {
      throw new Error(`SMAXPLUS_DOCS_DIR is set, but missing file: ${localPath}`);
    }
    console.log(`[docs] Reading ${filename} from SMAXPLUS_DOCS_DIR`);
    return readFileSync(localPath, "utf8");
  }

  const url = `${DOCS_BASE_URL}/${filename}`;
  console.log(`[docs] Fetching ${url}`);
  const res = await fetch(url, {
    headers: { "User-Agent": "SiteMaxPlus-Build" },
  });
  if (!res.ok) {
    throw new Error(`Failed to fetch ${url}: HTTP ${res.status} ${res.statusText}`);
  }
  return await res.text();
}

function formatSize(filePath: string): string {
  const bytes = statSync(filePath).size;
  return `${(bytes / 1024).toFixed(1)} KB`;
}

async function main(): Promise<void> {
  const started = Date.now();
  rmSync(DIST, { recursive: true, force: true });
  mkdirSync(path.join(DIST, "assets"), { recursive: true });

  // 1. Copy static public assets
  if (existsSync(PUBLIC)) {
    cpSync(PUBLIC, DIST, { recursive: true });
  }

  // 2. Self-host htmx.min.js
  const htmxSrc = path.join(ROOT, "node_modules/htmx.org/dist/htmx.min.js");
  cpSync(htmxSrc, path.join(DIST, "assets/htmx.min.js"));

  // 3. Compile Tailwind CSS v4
  const tailwindBin = path.join(
    ROOT,
    "node_modules/.bin",
    process.platform === "win32" ? "tailwindcss.cmd" : "tailwindcss",
  );
  execFileSync(
    tailwindBin,
    ["-i", path.join(ROOT, "src/styles/main.css"), "-o", path.join(DIST, "assets/styles.css"), "--minify"],
    { stdio: "inherit" },
  );

  // 4. Bundle client TypeScript with esbuild
  await esbuild({
    entryPoints: [path.join(ROOT, "src/scripts/main.ts")],
    bundle: true,
    minify: true,
    target: ["es2020"],
    format: "iife",
    outfile: path.join(DIST, "assets/app.js"),
  });

  // 5. Fetch live documentation from SMaxPlus (never committed in SiteMaxPlus)
  const [userGuideMd, troubleshootingMd] = await Promise.all([
    fetchDocMarkdown("USER_GUIDE.md"),
    fetchDocMarkdown("TROUBLESHOOTING.md"),
  ]);

  const userGuideDoc = renderMarkdownDoc(userGuideMd, "USER_GUIDE.md");
  const troubleshootingDoc = renderMarkdownDoc(troubleshootingMd, "TROUBLESHOOTING.md");

  // 6. Write static HTML pages
  writeOutput(
    "index.html",
    renderLayout({
      title: "SMaxPlus — Mathematical notebook powered by Maxima and Gnuplot",
      description:
        "A desktop mathematical notebook pairing persistent Maxima sessions with 2D math typesetting, interactive Gnuplot 2D/3D plots, Lua 5.4 scripting, and LaTeX/PDF export.",
      canonicalPath: "/",
      body: renderHomePage(),
    }),
  );

  writeOutput(
    "features/index.html",
    renderLayout({
      title: "Features",
      description:
        "Explore SMaxPlus features: symbolic Maxima math, 2D/3D Gnuplot plots, live sliders, Lua 5.4 shared symbols, LaTeX/Markdown/Image cells, multi-page export, and optional MCP.",
      canonicalPath: "/features/",
      body: renderFeaturesPage(),
    }),
  );

  writeOutput(
    "install/index.html",
    renderLayout({
      title: "Install",
      description:
        "Install SMaxPlus on Linux or Windows, download the latest release archive, or build from source with CMake and Qt 6.",
      canonicalPath: "/install/",
      body: renderInstallPage(),
    }),
  );

  writeOutput(
    "docs/index.html",
    renderLayout({
      title: "User Guide",
      description:
        "Task-oriented SMaxPlus User Guide covering cells, plotting, sliders, Lua scripting, pages, keyboard shortcuts, and export formats.",
      canonicalPath: "/docs/",
      body: renderDocsPage({
        active: "guide",
        doc: userGuideDoc,
        sourceUrl: `${GITHUB_BLOB_MAIN}/docs/user/USER_GUIDE.md`,
      }),
    }),
  );

  writeOutput(
    "docs/troubleshooting/index.html",
    renderLayout({
      title: "Troubleshooting",
      description:
        "Diagnose missing tools, Maxima session issues, Gnuplot/LaTeX rendering errors, notebook recovery, and MCP connections in SMaxPlus.",
      canonicalPath: "/docs/troubleshooting/",
      body: renderDocsPage({
        active: "troubleshooting",
        doc: troubleshootingDoc,
        sourceUrl: `${GITHUB_BLOB_MAIN}/docs/user/TROUBLESHOOTING.md`,
      }),
    }),
  );

  writeOutput(
    "404.html",
    renderLayout({
      title: "Page not found",
      description: "The requested page could not be found.",
      canonicalPath: "/404.html",
      body: renderNotFoundPage(),
    }),
  );

  // 7. Write HTMX static HTML partials
  for (const [name, html] of Object.entries({ ...INSTALL_PARTIALS, ...FEATURE_PARTIALS })) {
    writeOutput(`partials/${name}.html`, html);
  }

  const elapsed = Date.now() - started;
  console.log(`[build] Complete in ${elapsed}ms`);
  console.log(`  assets/styles.css  ${formatSize(path.join(DIST, "assets/styles.css"))}`);
  console.log(`  assets/app.js      ${formatSize(path.join(DIST, "assets/app.js"))}`);
  console.log(`  assets/htmx.min.js ${formatSize(path.join(DIST, "assets/htmx.min.js"))}`);
  console.log(`  docs/index.html    ${formatSize(path.join(DIST, "docs/index.html"))}`);
  console.log(
    `  docs/troubleshooting/index.html ${formatSize(path.join(DIST, "docs/troubleshooting/index.html"))}`,
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
