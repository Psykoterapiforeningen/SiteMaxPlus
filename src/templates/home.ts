import { INSTALL_PARTIALS, RELEASES_LATEST_URL } from "./partials.js";

export function renderHomePage(): string {
  return `<section class="breeze-grid-bg border-b border-[var(--breeze-border)]">
  <div class="max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-10 sm:pt-16 sm:pb-14">
    <div class="max-w-3xl space-y-5">
      <div class="flex flex-wrap items-center gap-2">
        <a href="${RELEASES_LATEST_URL}" data-release-notes target="_blank" rel="noopener noreferrer" hx-boost="false" class="breeze-badge no-underline hover:border-[var(--breeze-highlight)]">
          <span class="w-2 h-2 rounded-full bg-[var(--breeze-positive)]" aria-hidden="true"></span>
          <span>Latest release: <strong data-release-version class="text-[var(--breeze-text)]">latest</strong></span>
        </a>
        <span class="breeze-badge">Linux &amp; Windows</span>
        <span class="breeze-badge">GPL-3.0</span>
      </div>

      <h1 class="text-3xl sm:text-5xl font-bold tracking-tight leading-tight text-[var(--breeze-text)]">
        A fast, native mathematical notebook for symbolic math and plotting.
      </h1>

      <p class="text-base sm:text-lg text-[var(--breeze-muted)] leading-relaxed max-w-2xl">
        SMaxPlus pairs persistent <strong>Maxima</strong> computer algebra sessions with readable 2D math typesetting, interactive <strong>Gnuplot</strong> 2D/3D plots, bundled <strong>Lua 5.4</strong> scripting, and clean LaTeX/PDF export.
      </p>

      <div class="flex flex-wrap items-center gap-3 pt-1">
        <a href="/install/" class="breeze-btn-primary">Install SMaxPlus</a>
        <a href="/features/" class="breeze-btn">Explore Features</a>
        <a href="/docs/" class="breeze-btn">User Guide</a>
      </div>
    </div>

    <figure class="breeze-card overflow-hidden mt-10">
      <img
        src="/assets/screenshots/hero-light.webp"
        alt="SMaxPlus running in Breeze Light mode with symbolic math outputs and a Damped Harmonic Oscillator Gnuplot chart"
        class="screenshot-light w-full h-auto"
        width="1400"
        height="880"
        fetchpriority="high"
      >
      <img
        src="/assets/screenshots/hero-dark.webp"
        alt="SMaxPlus running in Breeze Dark mode with symbolic math outputs and a Damped Harmonic Oscillator Gnuplot chart"
        class="screenshot-dark w-full h-auto"
        width="1400"
        height="880"
      >
      <figcaption class="px-4 py-2 text-xs text-[var(--breeze-muted)] border-t border-[var(--breeze-border-subtle)] bg-[var(--breeze-alt-base)] flex items-center justify-between gap-2">
        <span>Real desktop capture from SMaxPlus — swaps automatically with Light / Dark mode.</span>
        <span class="hidden sm:inline font-mono">Maxima · Gnuplot · Lua 5.4</span>
      </figcaption>
    </figure>
  </div>
</section>

<section class="max-w-6xl mx-auto px-4 sm:px-6 pt-14">
  <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
    <div class="breeze-card p-5 space-y-2">
      <h2 class="font-semibold text-base">Persistent Maxima Sessions</h2>
      <p class="text-sm text-[var(--breeze-muted)] leading-relaxed">
        Each notebook tab runs its own isolated Maxima session. Variables, functions, and assumptions carry forward across cells and pages.
      </p>
    </div>
    <div class="breeze-card p-5 space-y-2">
      <h2 class="font-semibold text-base">Readable 2D Math</h2>
      <p class="text-sm text-[var(--breeze-muted)] leading-relaxed">
        Fractions, roots, integrals, sums, limits, and matrices render cleanly in place. Toggle between 2D Math, 2D Text, Linear, LaTeX, and Maxima output.
      </p>
    </div>
    <div class="breeze-card p-5 space-y-2">
      <h2 class="font-semibold text-base">2D/3D Plotting &amp; Sliders</h2>
      <p class="text-sm text-[var(--breeze-muted)] leading-relaxed">
        Build parametric, polar, 2D, and 3D Gnuplot graphs with live parameter sliders, curve tracing, and one-click SVG/PNG export.
      </p>
    </div>
    <div class="breeze-card p-5 space-y-2">
      <h2 class="font-semibold text-base">Lua 5.4 &amp; Shared Symbols</h2>
      <p class="text-sm text-[var(--breeze-muted)] leading-relaxed">
        Prepare data and define helpers in bundled Lua 5.4 cells, then reference them in Math and Plot cells with <code>\${name}</code>.
      </p>
    </div>
    <div class="breeze-card p-5 space-y-2">
      <h2 class="font-semibold text-base">Notes, LaTeX &amp; Reports</h2>
      <p class="text-sm text-[var(--breeze-muted)] leading-relaxed">
        Combine Markdown notes, LaTeX cells, and embedded images into multi-page notebooks and export cleanly to PDF, <code>.tex</code>, <code>.md</code>, or <code>.mac</code>.
      </p>
    </div>
    <div class="breeze-card p-5 space-y-2">
      <h2 class="font-semibold text-base">Optional Local MCP Server</h2>
      <p class="text-sm text-[var(--breeze-muted)] leading-relaxed">
        Connect MCP-compatible AI assistants to inspect notebooks, edit cells, evaluate math, and render plots. Disabled by default.
      </p>
    </div>
  </div>
</section>

<section class="max-w-6xl mx-auto px-4 sm:px-6 pt-14">
  <div class="breeze-card overflow-hidden">
    <div class="breeze-toolbar px-4 pt-3 flex items-end justify-between gap-4 overflow-x-auto">
      <div class="flex items-end gap-1" role="tablist" aria-label="Quick install platform">
        <button
          type="button"
          role="tab"
          data-tab-group="home-install"
          aria-selected="true"
          class="breeze-tab"
          hx-get="/partials/install-linux.html"
          hx-target="#home-install-panel"
          hx-swap="innerHTML"
        >Linux</button>
        <button
          type="button"
          role="tab"
          data-tab-group="home-install"
          aria-selected="false"
          class="breeze-tab"
          hx-get="/partials/install-windows.html"
          hx-target="#home-install-panel"
          hx-swap="innerHTML"
        >Windows</button>
        <button
          type="button"
          role="tab"
          data-tab-group="home-install"
          aria-selected="false"
          class="breeze-tab"
          hx-get="/partials/install-source.html"
          hx-target="#home-install-panel"
          hx-swap="innerHTML"
        >Build from Source</button>
      </div>
      <a href="/install/" class="text-xs pb-2.5 shrink-0 hover:underline">Full install guide →</a>
    </div>
    <div id="home-install-panel" class="p-5 sm:p-6">
      ${INSTALL_PARTIALS["install-linux"]}
    </div>
  </div>
</section>
`;
}
