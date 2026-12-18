import type { RenderedDoc } from "../../scripts/markdown.js";

export interface DocsPageOptions {
  active: "guide" | "troubleshooting";
  doc: RenderedDoc;
  sourceUrl: string;
}

export function renderDocsPage(options: DocsPageOptions): string {
  const tocItems = options.doc.toc
    .map((item) => {
      const indent = item.level === 3 ? "pl-3 text-xs" : "text-sm font-medium";
      return `<li><a href="#${item.id}" hx-boost="false" class="block py-1 px-2 rounded hover:bg-[var(--breeze-highlight-soft)] text-[var(--breeze-text)] no-underline ${indent}">${item.text}</a></li>`;
    })
    .join("\n");

  const guideActive = options.active === "guide" ? ' aria-selected="true"' : ' aria-selected="false"';
  const troubleActive =
    options.active === "troubleshooting" ? ' aria-selected="true"' : ' aria-selected="false"';

  return `<div class="max-w-6xl mx-auto px-4 sm:px-6 pt-8 sm:pt-10">
  <div class="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--breeze-border)] mb-8">
    <div class="flex items-end gap-1" role="tablist" aria-label="Documentation sections">
      <a href="/docs/" role="tab" class="breeze-tab no-underline"${guideActive}>User Guide</a>
      <a href="/docs/troubleshooting/" role="tab" class="breeze-tab no-underline"${troubleActive}>Troubleshooting</a>
    </div>
    <a href="${options.sourceUrl}" target="_blank" rel="noopener noreferrer" hx-boost="false" class="text-xs pb-2 text-[var(--breeze-muted)] hover:underline">
      Source on GitHub ↗
    </a>
  </div>

  <div class="grid gap-8 lg:grid-cols-12 items-start">
    <aside class="lg:col-span-3 lg:sticky lg:top-20 space-y-3">
      <div class="breeze-card p-3 space-y-2.5">
        <label for="docs-filter" class="sr-only">Filter sections</label>
        <input
          id="docs-filter"
          type="search"
          data-docs-filter
          placeholder="Filter sections…"
          class="breeze-input text-xs"
        >
        <nav aria-label="Table of contents" class="max-h-[65vh] overflow-y-auto pr-1">
          <ul data-docs-toc class="space-y-0.5">
            ${tocItems}
          </ul>
        </nav>
      </div>
    </aside>

    <article class="lg:col-span-9 breeze-card p-6 sm:p-8 min-w-0">
      <div class="prose-breeze">
        ${options.doc.html}
      </div>
    </article>
  </div>
</div>
`;
}
