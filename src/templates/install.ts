import { INSTALL_PARTIALS, RELEASES_LATEST_URL } from "./partials.js";

export function renderInstallPage(): string {
  return `<section class="max-w-6xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14 space-y-10">
  <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
    <div class="max-w-2xl space-y-3">
      <h1 class="text-3xl sm:text-4xl font-bold tracking-tight">Install &amp; Downloads</h1>
      <p class="text-base text-[var(--breeze-muted)] leading-relaxed">
        Install SMaxPlus in one command on Linux or Windows, or download the latest release archive directly.
      </p>
    </div>
    <div class="breeze-card-alt px-4 py-2.5 text-sm shrink-0">
      <div class="text-xs text-[var(--breeze-muted)]">Latest release</div>
      <div class="flex items-center gap-2 mt-0.5">
        <strong data-release-version class="font-mono">latest</strong>
        <span data-release-date class="text-xs text-[var(--breeze-muted)]"></span>
      </div>
      <a href="${RELEASES_LATEST_URL}" data-release-notes target="_blank" rel="noopener noreferrer" hx-boost="false" class="text-xs underline">
        Release notes on GitHub →
      </a>
    </div>
  </div>

  <div class="breeze-card overflow-hidden">
    <div class="breeze-toolbar px-3 pt-2.5 overflow-x-auto">
      <div class="flex items-end gap-1 min-w-max" role="tablist" aria-label="Install method">
        <button
          type="button"
          role="tab"
          data-tab-group="install-page"
          aria-selected="true"
          class="breeze-tab"
          hx-get="/partials/install-linux.html"
          hx-target="#install-page-panel"
          hx-swap="innerHTML"
        >Linux (x86_64)</button>
        <button
          type="button"
          role="tab"
          data-tab-group="install-page"
          aria-selected="false"
          class="breeze-tab"
          hx-get="/partials/install-windows.html"
          hx-target="#install-page-panel"
          hx-swap="innerHTML"
        >Windows (x86_64)</button>
        <button
          type="button"
          role="tab"
          data-tab-group="install-page"
          aria-selected="false"
          class="breeze-tab"
          hx-get="/partials/install-source.html"
          hx-target="#install-page-panel"
          hx-swap="innerHTML"
        >Build from Source</button>
      </div>
    </div>
    <div id="install-page-panel" class="p-5 sm:p-7">
      ${INSTALL_PARTIALS["install-linux"]}
    </div>
  </div>

  <div id="requirements" class="space-y-4 scroll-mt-20">
    <h2 class="text-2xl font-semibold tracking-tight">Runtime Requirements</h2>
    <p class="text-sm text-[var(--breeze-muted)] max-w-3xl">
      SMaxPlus detects these tools automatically at startup. If <strong>Maxima</strong> or <strong>Gnuplot</strong> is missing, use the in-app installer banner (WinGet on Windows; APT, DNF, Pacman, or Zypper on Linux) or configure custom executable paths in <strong>Settings</strong>.
    </p>
    <div class="breeze-card overflow-x-auto">
      <table class="w-full text-sm border-collapse">
        <thead class="bg-[var(--breeze-alt-base)] border-b border-[var(--breeze-border)]">
          <tr>
            <th class="text-left px-4 py-2.5 font-semibold">Tool</th>
            <th class="text-left px-4 py-2.5 font-semibold">Required</th>
            <th class="text-left px-4 py-2.5 font-semibold">Purpose</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-[var(--breeze-border-subtle)]">
          <tr>
            <td class="px-4 py-3 font-mono font-medium">maxima</td>
            <td class="px-4 py-3"><span class="breeze-badge text-[var(--breeze-positive)] border-[var(--breeze-positive)]">Yes</span></td>
            <td class="px-4 py-3 text-[var(--breeze-muted)]">Symbolic and numerical computation in Math cells.</td>
          </tr>
          <tr>
            <td class="px-4 py-3 font-mono font-medium">gnuplot</td>
            <td class="px-4 py-3"><span class="breeze-badge text-[var(--breeze-positive)] border-[var(--breeze-positive)]">Yes</span></td>
            <td class="px-4 py-3 text-[var(--breeze-muted)]">2D/3D Plot cells and inline Maxima <code>plot2d</code>/<code>plot3d</code> captures.</td>
          </tr>
          <tr>
            <td class="px-4 py-3 font-mono font-medium">pdflatex + dvisvgm</td>
            <td class="px-4 py-3"><span class="breeze-badge">Optional</span></td>
            <td class="px-4 py-3 text-[var(--breeze-muted)]">Full LaTeX cell rendering and PDF export. Falls back to the built-in math renderer when absent.</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>

  <div class="grid gap-4 md:grid-cols-2">
    <div class="breeze-card-alt p-5 space-y-2">
      <h3 class="font-semibold">All Release Downloads</h3>
      <p class="text-sm text-[var(--breeze-muted)]">
        Browse older versions, prereleases, and SHA-256 checksums on GitHub Releases.
      </p>
      <a href="https://github.com/Psykoterapiforeningen/SMaxPlus/releases" target="_blank" rel="noopener noreferrer" hx-boost="false" class="inline-block text-sm font-medium underline">
        View all releases →
      </a>
    </div>
    <div class="breeze-card-alt p-5 space-y-2">
      <h3 class="font-semibold">Need Help Getting Started?</h3>
      <p class="text-sm text-[var(--breeze-muted)]">
        Read the User Guide or check Troubleshooting for common tool setup issues.
      </p>
      <div class="flex gap-4 text-sm font-medium">
        <a href="/docs/" class="underline">User Guide →</a>
        <a href="/docs/troubleshooting/" class="underline">Troubleshooting →</a>
      </div>
    </div>
  </div>
</section>
`;
}
