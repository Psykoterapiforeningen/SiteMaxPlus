export interface LayoutOptions {
  title: string;
  description: string;
  canonicalPath: string;
  body: string;
}

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/features/", label: "Features" },
  { href: "/install/", label: "Install" },
  { href: "/docs/", label: "Docs" },
];

const THEME_INIT_SCRIPT = `<script>
(function(){try{var m=localStorage.getItem('smax-theme')||'system';var d=window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches;var dark=m==='dark'||(m==='system'&&d);document.documentElement.classList.toggle('dark',dark);document.documentElement.dataset.themeMode=m;}catch(e){}})();
</script>`;

function renderNavLinks(currentPath: string, className: string): string {
  return NAV_ITEMS.map((item) => {
    const isDocs =
      item.href === "/docs/" &&
      (currentPath === "/docs/" || currentPath.startsWith("/docs/"));
    const isActive = item.href === currentPath || isDocs;
    const aria = isActive ? ' aria-current="page"' : "";
    return `<a href="${item.href}" class="${className}"${aria}>${item.label}</a>`;
  }).join("\n");
}

export function renderLayout(options: LayoutOptions): string {
  const fullTitle =
    options.canonicalPath === "/"
      ? options.title
      : `${options.title} — SMaxPlus`;

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${fullTitle}</title>
  <meta name="description" content="${options.description}">
  <link rel="icon" type="image/svg+xml" href="/assets/icon.svg">
  <link rel="canonical" href="https://smp.insanitysmp.dk${options.canonicalPath}">
  ${THEME_INIT_SCRIPT}
  <link rel="stylesheet" href="/assets/styles.css">
  <script src="/assets/htmx.min.js" defer></script>
  <script src="/assets/app.js" defer></script>
</head>
<body class="flex flex-col min-h-screen" hx-boost="true">
  <a href="#main-content" class="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 breeze-btn-primary">
    Skip to content
  </a>

  <header class="breeze-header sticky top-0 z-40">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
      <a href="/" class="flex items-center gap-2.5 text-[var(--breeze-text)] no-underline font-semibold tracking-tight shrink-0">
        <img src="/assets/icon.svg" alt="" width="28" height="28" class="w-7 h-7 block">
        <span>SMaxPlus</span>
      </a>

      <nav class="hidden md:flex items-center gap-1" aria-label="Main navigation">
        ${renderNavLinks(options.canonicalPath, "breeze-nav-link")}
      </nav>

      <div class="flex items-center gap-2">
        <button
          type="button"
          data-theme-toggle
          class="breeze-btn text-xs px-2.5 py-1.5"
          aria-label="Theme: System (click to switch)"
          title="Theme: System"
        >
          <svg class="w-3.5 h-3.5 shrink-0" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
            <circle cx="8" cy="8" r="5.5"/>
            <path d="M8 2.5a5.5 5.5 0 0 1 0 11z" fill="currentColor" stroke="none"/>
          </svg>
          <span data-theme-label>System</span>
        </button>

        <a
          href="https://github.com/Psykoterapiforeningen/SMaxPlus"
          target="_blank"
          rel="noopener noreferrer"
          hx-boost="false"
          class="breeze-btn hidden sm:inline-flex text-xs px-2.5 py-1.5"
          aria-label="SMaxPlus on GitHub"
        >
          <svg class="w-3.5 h-3.5" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.5 7.5 0 0 1 2-.27c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/>
          </svg>
          <span>GitHub</span>
        </a>

        <button
          type="button"
          id="mobile-menu-btn"
          class="breeze-btn md:hidden px-2 py-1.5"
          aria-expanded="false"
          aria-controls="mobile-menu"
          aria-label="Toggle navigation menu"
        >
          <svg class="w-4 h-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
            <path d="M2 4h12M2 8h12M2 12h12"/>
          </svg>
        </button>
      </div>
    </div>

    <div id="mobile-menu" class="hidden md:hidden border-t border-[var(--breeze-border)] bg-[var(--breeze-base)] px-4 py-2">
      <nav class="flex flex-col gap-1" aria-label="Mobile navigation">
        ${renderNavLinks(options.canonicalPath, "breeze-nav-link block")}
        <a
          href="https://github.com/Psykoterapiforeningen/SMaxPlus"
          target="_blank"
          rel="noopener noreferrer"
          hx-boost="false"
          class="breeze-nav-link block"
        >GitHub</a>
      </nav>
    </div>
  </header>

  <main id="main-content" class="flex-1">
    ${options.body}
  </main>

  <footer class="breeze-footer mt-16">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[var(--breeze-muted)]">
      <div class="flex items-center gap-2">
        <img src="/assets/icon.svg" alt="" width="18" height="18" class="w-4 h-4 block">
        <span>SMaxPlus — Mathematical notebook powered by Maxima and Gnuplot.</span>
        <span class="hidden sm:inline">·</span>
        <a href="https://github.com/Psykoterapiforeningen/SMaxPlus/blob/main/LICENSE.txt" target="_blank" rel="noopener noreferrer" hx-boost="false">GPL-3.0</a>
      </div>
      <div class="flex flex-wrap items-center gap-4">
        <a href="/features/">Features</a>
        <a href="/install/">Install</a>
        <a href="/docs/">User Guide</a>
        <a href="/docs/troubleshooting/">Troubleshooting</a>
        <a href="https://github.com/Psykoterapiforeningen/SMaxPlus" target="_blank" rel="noopener noreferrer" hx-boost="false">Source</a>
      </div>
    </div>
  </footer>
</body>
</html>
`;
}
