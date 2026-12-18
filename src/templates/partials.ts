export const RELEASES_LATEST_URL =
  "https://github.com/Psykoterapiforeningen/SMaxPlus/releases/latest";

export function renderCodeBlock(code: string, lang: string, id: string): string {
  const escaped = code
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
  return `<div class="breeze-code-block">
  <div class="flex items-center justify-between px-3 py-1.5 border-b border-[var(--breeze-border-subtle)] bg-[var(--breeze-alt-base)] text-xs text-[var(--breeze-muted)]">
    <span class="font-mono">${lang}</span>
    <button type="button" class="copy-btn" data-copy-target="#${id}">
      <span data-copy-label>Copy</span>
    </button>
  </div>
  <pre id="${id}"><code>${escaped}</code></pre>
</div>`;
}

export const INSTALL_PARTIALS: Record<string, string> = {
  "install-linux": `<div class="space-y-4">
  <p class="text-sm text-[var(--breeze-muted)]">
    Installs SMaxPlus for <strong>Linux (x86_64)</strong> into <code>~/.local</code> by default. Append <code>--uninstall</code> to remove it.
  </p>
  ${renderCodeBlock(
    "curl -fsSL https://raw.githubusercontent.com/Psykoterapiforeningen/SMaxPlus/main/scripts/install.sh | bash -s --",
    "bash",
    "cmd-install-linux",
  )}
  <div class="flex flex-wrap items-center gap-3 pt-1">
    <a href="${RELEASES_LATEST_URL}" data-download-linux class="breeze-btn">
      <span>Download .tar.gz</span>
      <span data-asset-size class="text-xs text-[var(--breeze-muted)]"></span>
    </a>
    <a href="${RELEASES_LATEST_URL}" data-download-linux-sha class="hidden text-xs font-mono hover:underline" target="_blank" rel="noopener noreferrer">
      SHA-256 checksum
    </a>
    <span class="text-xs text-[var(--breeze-muted)]">
      Requires <strong>Maxima</strong> and <strong>Gnuplot</strong> (SMaxPlus can install them via APT, DNF, Pacman, or Zypper).
    </span>
  </div>
</div>`,

  "install-windows": `<div class="space-y-4">
  <p class="text-sm text-[var(--breeze-muted)]">
    Installs SMaxPlus for <strong>Windows (x86_64)</strong> into <code>%LOCALAPPDATA%\\SMaxPlus</code>, adds it to your user <code>PATH</code>, and creates a Start Menu shortcut.
  </p>
  ${renderCodeBlock(
    "irm https://raw.githubusercontent.com/Psykoterapiforeningen/SMaxPlus/main/scripts/install.ps1 | iex",
    "powershell",
    "cmd-install-windows",
  )}
  <div class="flex flex-wrap items-center gap-3 pt-1">
    <a href="${RELEASES_LATEST_URL}" data-download-windows class="breeze-btn">
      <span>Download .zip</span>
      <span data-asset-size class="text-xs text-[var(--breeze-muted)]"></span>
    </a>
    <a href="${RELEASES_LATEST_URL}" data-download-windows-sha class="hidden text-xs font-mono hover:underline" target="_blank" rel="noopener noreferrer">
      SHA-256 checksum
    </a>
    <span class="text-xs text-[var(--breeze-muted)]">
      Requires <strong>Maxima</strong> and <strong>Gnuplot</strong> (SMaxPlus can install them via WinGet).
    </span>
  </div>
</div>`,

  "install-source": `<div class="space-y-4">
  <p class="text-sm text-[var(--breeze-muted)]">
    Build SMaxPlus locally with CMake, Qt 6, and KDE Frameworks 6.
  </p>
  ${renderCodeBlock(
    `git clone https://github.com/Psykoterapiforeningen/SMaxPlus.git
cd SMaxPlus
cmake -B build -DCMAKE_BUILD_TYPE=Release
cmake --build build -j$(nproc)`,
    "bash",
    "cmd-install-source",
  )}
  <p class="text-xs text-[var(--breeze-muted)]">
    See the full <a href="https://github.com/Psykoterapiforeningen/SMaxPlus/blob/main/docs/developer/BUILDING.md" target="_blank" rel="noopener noreferrer" class="underline">Building &amp; Testing Guide</a> for dependencies, CTest, and packaging options.
  </p>
</div>`,
};

function renderScreenshotPair(name: string, alt: string, caption: string): string {
  return `<figure class="breeze-card overflow-hidden">
  <img src="/assets/screenshots/${name}-light.webp" alt="${alt} (Breeze Light)" class="screenshot-light w-full h-auto" loading="lazy" width="1400" height="880">
  <img src="/assets/screenshots/${name}-dark.webp" alt="${alt} (Breeze Dark)" class="screenshot-dark w-full h-auto" loading="lazy" width="1400" height="880">
  <figcaption class="px-4 py-2 text-xs text-[var(--breeze-muted)] border-t border-[var(--breeze-border-subtle)] bg-[var(--breeze-alt-base)]">${caption}</figcaption>
</figure>`;
}

export const FEATURE_PARTIALS: Record<string, string> = {
  "feature-math": `<div class="grid gap-6 lg:grid-cols-12 items-start">
  <div class="lg:col-span-5 space-y-4">
    <h2 class="text-xl font-semibold">Symbolic Math &amp; 2D Typesetting</h2>
    <p class="text-sm text-[var(--breeze-muted)] leading-relaxed">
      Every notebook tab runs its own persistent <strong>Maxima</strong> session, so variables, functions, assumptions, and calculation history stay available across every cell and page.
    </p>
    <ul class="space-y-2 text-sm">
      <li class="flex gap-2"><span class="text-[var(--breeze-highlight)] font-bold">•</span><span>Automatic 2D rendering for fractions, roots, integrals, sums, products, limits, matrices, and Greek symbols.</span></li>
      <li class="flex gap-2"><span class="text-[var(--breeze-highlight)] font-bold">•</span><span>Switch any output between <strong>2D Math</strong>, <strong>2D Text</strong>, <strong>Linear</strong>, <strong>LaTeX</strong>, and <strong>Maxima</strong> views.</span></li>
      <li class="flex gap-2"><span class="text-[var(--breeze-highlight)] font-bold">•</span><span>Autocomplete (<kbd class="px-1 py-0.5 text-xs border border-[var(--breeze-border)] rounded bg-[var(--breeze-alt-base)]">Tab</kbd> / <kbd class="px-1 py-0.5 text-xs border border-[var(--breeze-border)] rounded bg-[var(--breeze-alt-base)]">Ctrl+Space</kbd>) and integrated Maxima manual lookup (<kbd class="px-1 py-0.5 text-xs border border-[var(--breeze-border)] rounded bg-[var(--breeze-alt-base)]">F1</kbd>).</span></li>
    </ul>
  </div>
  <div class="lg:col-span-7">
    ${renderScreenshotPair(
      "hero",
      "SMaxPlus Math cells with symbolic integration, quadratic roots, and 2D Gnuplot output",
      "Real SMaxPlus screenshot showing evaluated Maxima cells and a rendered Gnuplot graph.",
    )}
  </div>
</div>`,

  "feature-plots": `<div class="grid gap-6 lg:grid-cols-12 items-start">
  <div class="lg:col-span-5 space-y-4">
    <h2 class="text-xl font-semibold">Interactive 2D/3D Plotting &amp; Sliders</h2>
    <p class="text-sm text-[var(--breeze-muted)] leading-relaxed">
      Create dedicated <strong>Plot cells</strong> powered by <strong>Gnuplot</strong> for 2D curves, 3D surfaces, parametric plots, polar graphs, or custom scripts — all styled to match Breeze Light, Breeze Dark, or Classic Gnuplot.
    </p>
    <ul class="space-y-2 text-sm">
      <li class="flex gap-2"><span class="text-[var(--breeze-highlight)] font-bold">•</span><span>Bind expressions, titles, labels, and bounds to shared Maxima or Lua symbols with <code>\${...}</code>.</span></li>
      <li class="flex gap-2"><span class="text-[var(--breeze-highlight)] font-bold">•</span><span>Attach live <strong>Sliders</strong> with Play/Pause animation and automatic recalculation.</span></li>
      <li class="flex gap-2"><span class="text-[var(--breeze-highlight)] font-bold">•</span><span>Hover 2D plots to trace curves and estimate roots, intersections, minima, and maxima.</span></li>
      <li class="flex gap-2"><span class="text-[var(--breeze-highlight)] font-bold">•</span><span>Export any plot directly to SVG or PNG, or extract inline <code>plot2d</code>/<code>plot3d</code> outputs into linked Plot cells.</span></li>
    </ul>
  </div>
  <div class="lg:col-span-7">
    ${renderScreenshotPair(
      "plots",
      "SMaxPlus 3D Gnuplot surface plot and slider-driven oscillation",
      "3D radial wave surface and parameterized 2D plot driven by live sliders in the Inspector.",
    )}
  </div>
</div>`,

  "feature-lua": `<div class="grid gap-6 lg:grid-cols-12 items-start">
  <div class="lg:col-span-5 space-y-4">
    <h2 class="text-xl font-semibold">Bundled Lua 5.4 &amp; Shared Symbols</h2>
    <p class="text-sm text-[var(--breeze-muted)] leading-relaxed">
      Write scripts and prepare parameters right inside your notebook with a bundled <strong>Lua 5.4</strong> interpreter. Published globals and functions automatically flow into Maxima and Gnuplot.
    </p>
    <ul class="space-y-2 text-sm">
      <li class="flex gap-2"><span class="text-[var(--breeze-highlight)] font-bold">•</span><span>Use <code>\${name}</code> or <code>\${f(args)}</code> in Math and Plot cells to pull values directly from Lua.</span></li>
      <li class="flex gap-2"><span class="text-[var(--breeze-highlight)] font-bold">•</span><span>Read values back in Lua using <code>smax.get(...)</code>, <code>smax.set(...)</code>, and <code>smax.origin(...)</code>.</span></li>
      <li class="flex gap-2"><span class="text-[var(--breeze-highlight)] font-bold">•</span><span>Live syntax diagnostics plus optional <code>luacheck</code> linting and opt-in <code>lua-language-server</code> support.</span></li>
      <li class="flex gap-2"><span class="text-[var(--breeze-highlight)] font-bold">•</span><span>Inspect every shared symbol and its defining cell in the <strong>Symbols</strong> dock view.</span></li>
    </ul>
  </div>
  <div class="lg:col-span-7">
    ${renderScreenshotPair(
      "lua",
      "SMaxPlus Lua 5.4 cell sharing parameters with Maxima and Gnuplot",
      "Lua parameters feeding directly into symbolic Maxima differentiation and Gnuplot rendering.",
    )}
  </div>
</div>`,

  "feature-notes": `<div class="grid gap-6 md:grid-cols-3">
  <div class="breeze-card p-5 space-y-2">
    <h3 class="font-semibold">Markdown Notes</h3>
    <p class="text-sm text-[var(--breeze-muted)]">
      Write explanations, headings, lists, links, and tables alongside your math. Double-click or press Edit to toggle cleanly between source and rendered notes.
    </p>
  </div>
  <div class="breeze-card p-5 space-y-2">
    <h3 class="font-semibold">LaTeX Cells</h3>
    <p class="text-sm text-[var(--breeze-muted)]">
      Supports full LaTeX documents with per-notebook custom preambles when <code>pdflatex</code> and <code>dvisvgm</code> are installed — and falls back automatically to the built-in math renderer otherwise.
    </p>
  </div>
  <div class="breeze-card p-5 space-y-2">
    <h3 class="font-semibold">Image Cells</h3>
    <p class="text-sm text-[var(--breeze-muted)]">
      Insert PNG, JPEG, SVG, WebP, GIF, or BMP figures via file picker, drag-and-drop, or clipboard. Embed inside the <code>.smax</code> file for easy sharing or link to external files.
    </p>
  </div>
</div>`,

  "feature-export": `<div class="grid gap-6 md:grid-cols-2">
  <div class="breeze-card p-5 space-y-3">
    <h3 class="font-semibold text-base">Organized Multi-Page Notebooks</h3>
    <p class="text-sm text-[var(--breeze-muted)]">
      Split long assignments or reports into named pages that share one persistent Maxima session. Use the <strong>Pages</strong> and <strong>Outline</strong> panels to navigate, reorder, and run a single page (<kbd class="px-1 py-0.5 text-xs border border-[var(--breeze-border)] rounded bg-[var(--breeze-alt-base)]">Ctrl+Alt+Return</kbd>) or everything in order.
    </p>
    <p class="text-sm text-[var(--breeze-muted)]">
      Automatic local recovery copies protect unsaved work every 30 seconds by default, including brand-new notebooks you have never saved.
    </p>
  </div>
  <div class="breeze-card p-5 space-y-3">
    <h3 class="font-semibold text-base">Clean Document Export</h3>
    <p class="text-sm text-[var(--breeze-muted)]">Export an entire notebook — or just the active page — in the background:</p>
    <div class="grid grid-cols-2 gap-2 text-sm">
      <div class="breeze-card-alt px-3 py-2"><strong>PDF</strong><div class="text-xs text-[var(--breeze-muted)]">Publication-ready report</div></div>
      <div class="breeze-card-alt px-3 py-2"><strong>LaTeX (.tex)</strong><div class="text-xs text-[var(--breeze-muted)]">With Markdown-to-TeX</div></div>
      <div class="breeze-card-alt px-3 py-2"><strong>Markdown (.md)</strong><div class="text-xs text-[var(--breeze-muted)]">Portable plain text</div></div>
      <div class="breeze-card-alt px-3 py-2"><strong>Maxima (.mac)</strong><div class="text-xs text-[var(--breeze-muted)]">Runnable CAS script</div></div>
    </div>
  </div>
</div>`,

  "feature-mcp": `<div class="grid gap-6 lg:grid-cols-12 items-start">
  <div class="lg:col-span-6 space-y-3">
    <h2 class="text-xl font-semibold">Optional AI Assistant Integration (MCP)</h2>
    <p class="text-sm text-[var(--breeze-muted)] leading-relaxed">
      SMaxPlus ships with an optional local <strong>Model Context Protocol (MCP)</strong> server (disabled by default). When enabled in <strong>Settings → AI / MCP Server</strong>, compatible assistants can inspect and edit open notebooks, manage pages, evaluate expressions, and render plots.
    </p>
    <ul class="space-y-1.5 text-sm text-[var(--breeze-muted)]">
      <li>• Off by default — opt in explicitly per installation.</li>
      <li>• Live connection status indicator right in the tab bar.</li>
      <li>• Separate permission toggle for changing user preferences.</li>
    </ul>
  </div>
  <div class="lg:col-span-6">
    ${renderCodeBlock(
      `{
  "mcpServers": {
    "smaxplus": {
      "command": "smaxplus",
      "args": ["--mcp"]
    }
  }
}`,
      "json",
      "cmd-mcp-config",
    )}
  </div>
</div>`,
};
