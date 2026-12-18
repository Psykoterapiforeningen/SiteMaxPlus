import { FEATURE_PARTIALS } from "./partials.js";

const FEATURE_TABS = [
  { id: "math", label: "Math & 2D Output" },
  { id: "plots", label: "Plotting & Sliders" },
  { id: "lua", label: "Lua 5.4 & Symbols" },
  { id: "notes", label: "Notes, LaTeX & Images" },
  { id: "export", label: "Pages & Export" },
  { id: "mcp", label: "AI / MCP" },
];

export function renderFeaturesPage(): string {
  const tabsHtml = FEATURE_TABS.map(
    (tab, idx) => `<button
  type="button"
  role="tab"
  data-tab-group="features"
  aria-selected="${idx === 0 ? "true" : "false"}"
  class="breeze-tab"
  hx-get="/partials/feature-${tab.id}.html"
  hx-target="#feature-panel"
  hx-swap="innerHTML"
>${tab.label}</button>`,
  ).join("\n");

  return `<section class="max-w-6xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14 space-y-8">
  <div class="max-w-3xl space-y-3">
    <h1 class="text-3xl sm:text-4xl font-bold tracking-tight">Features</h1>
    <p class="text-base text-[var(--breeze-muted)] leading-relaxed">
      Six cell types, a persistent Maxima session per tab, dockable workspace panels, and background export — built with Qt 6 and KDE Kirigami to feel native and responsive.
    </p>
  </div>

  <div class="breeze-card overflow-hidden">
    <div class="breeze-toolbar px-3 pt-2.5 overflow-x-auto">
      <div class="flex items-end gap-1 min-w-max" role="tablist" aria-label="Feature showcase">
        ${tabsHtml}
      </div>
    </div>
    <div id="feature-panel" class="p-5 sm:p-7">
      ${FEATURE_PARTIALS["feature-math"]}
    </div>
  </div>

  <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3 pt-2">
    <div class="breeze-card-alt p-5 space-y-1.5">
      <h2 class="font-semibold text-sm">Dockable Panels</h2>
      <p class="text-sm text-[var(--breeze-muted)]">
        Arrange <strong>Palette</strong>, <strong>Outline</strong>, <strong>Pages</strong>, <strong>Inspector</strong>, <strong>Symbols</strong>, and <strong>Reference</strong> across either side of the window.
      </p>
    </div>
    <div class="breeze-card-alt p-5 space-y-1.5">
      <h2 class="font-semibold text-sm">Undo, Redo &amp; Recovery</h2>
      <p class="text-sm text-[var(--breeze-muted)]">
        Full per-notebook undo/redo history plus automatic local recovery copies every 30 seconds — even for unsaved notebooks.
      </p>
    </div>
    <div class="breeze-card-alt p-5 space-y-1.5">
      <h2 class="font-semibold text-sm">Keyboard-First Workflow</h2>
      <p class="text-sm text-[var(--breeze-muted)]">
        Evaluate cells with <kbd class="px-1 py-0.5 text-xs border border-[var(--breeze-border)] rounded bg-[var(--breeze-base)]">Shift+Enter</kbd>, run the page with <kbd class="px-1 py-0.5 text-xs border border-[var(--breeze-border)] rounded bg-[var(--breeze-base)]">Ctrl+Alt+Return</kbd>, and look up docs with <kbd class="px-1 py-0.5 text-xs border border-[var(--breeze-border)] rounded bg-[var(--breeze-base)]">F1</kbd>.
      </p>
    </div>
    <div class="breeze-card-alt p-5 space-y-1.5">
      <h2 class="font-semibold text-sm">System, Light &amp; Dark Themes</h2>
      <p class="text-sm text-[var(--breeze-muted)]">
        Follows your desktop theme or locks to Breeze Light / Breeze Dark, with separate plot themes for editing and exporting.
      </p>
    </div>
    <div class="breeze-card-alt p-5 space-y-1.5">
      <h2 class="font-semibold text-sm">Built-in Interactive Guides</h2>
      <p class="text-sm text-[var(--breeze-muted)]">
        Open <strong>Help</strong> inside SMaxPlus for runnable SMaxPlus, Maxima, Gnuplot, and Lua Tools examples.
      </p>
    </div>
    <div class="breeze-card-alt p-5 space-y-1.5">
      <h2 class="font-semibold text-sm">Self-Contained <code>.smax</code> Files</h2>
      <p class="text-sm text-[var(--breeze-muted)]">
        Readable JSON notebook format with embedded images, per-notebook export settings, LaTeX preambles, and slider definitions.
      </p>
    </div>
  </div>
</section>
`;
}
