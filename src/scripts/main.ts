type ThemeMode = "system" | "light" | "dark";

interface ReleaseAsset {
  name: string;
  browser_download_url: string;
  size: number;
}

interface GitHubRelease {
  tag_name: string;
  html_url: string;
  published_at: string;
  name?: string;
  assets: ReleaseAsset[];
}

const THEME_KEY = "smax-theme";
const RELEASE_CACHE_KEY = "smax-latest-release-v1";
const RELEASE_CACHE_TTL_MS = 10 * 60 * 1000;
const RELEASE_API_URL =
  "https://api.github.com/repos/Psykoterapiforeningen/SMaxPlus/releases/latest";

const THEME_ORDER: ThemeMode[] = ["system", "light", "dark"];
const THEME_LABELS: Record<ThemeMode, string> = {
  system: "System",
  light: "Light",
  dark: "Dark",
};

function getStoredTheme(): ThemeMode {
  try {
    const raw = localStorage.getItem(THEME_KEY);
    if (raw === "light" || raw === "dark" || raw === "system") {
      return raw;
    }
  } catch {
    // Ignore storage errors (private mode, blocked storage)
  }
  return "system";
}

function applyTheme(mode: ThemeMode): void {
  const prefersDark =
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;
  const isDark = mode === "dark" || (mode === "system" && prefersDark);
  document.documentElement.classList.toggle("dark", isDark);
  document.documentElement.dataset.themeMode = mode;

  document.querySelectorAll<HTMLButtonElement>("[data-theme-toggle]").forEach((btn) => {
    btn.dataset.mode = mode;
    btn.setAttribute("aria-label", `Theme: ${THEME_LABELS[mode]} (click to switch)`);
    btn.setAttribute("title", `Theme: ${THEME_LABELS[mode]}`);
    const label = btn.querySelector<HTMLElement>("[data-theme-label]");
    if (label) {
      label.textContent = THEME_LABELS[mode];
    }
  });
}

function cycleTheme(): void {
  const current = getStoredTheme();
  const next = THEME_ORDER[(THEME_ORDER.indexOf(current) + 1) % THEME_ORDER.length];
  try {
    localStorage.setItem(THEME_KEY, next);
  } catch {
    // Ignore storage errors
  }
  applyTheme(next);
}

function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return "";
  const mb = bytes / (1024 * 1024);
  return `${mb.toFixed(1)} MB`;
}

function formatDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function findAsset(release: GitHubRelease, matcher: (name: string) => boolean): ReleaseAsset | undefined {
  return release.assets.find((asset) => matcher(asset.name.toLowerCase()));
}

function applyRelease(release: GitHubRelease): void {
  const version = release.tag_name.startsWith("v")
    ? release.tag_name
    : `v${release.tag_name}`;

  document.querySelectorAll<HTMLElement>("[data-release-version]").forEach((el) => {
    el.textContent = version;
  });

  const dateText = formatDate(release.published_at);
  if (dateText) {
    document.querySelectorAll<HTMLElement>("[data-release-date]").forEach((el) => {
      el.textContent = dateText;
    });
  }

  if (release.html_url) {
    document.querySelectorAll<HTMLAnchorElement>("[data-release-notes]").forEach((el) => {
      el.href = release.html_url;
    });
  }

  const linux = findAsset(
    release,
    (name) => name.includes("linux") && name.endsWith(".tar.gz"),
  );
  const linuxSha = findAsset(
    release,
    (name) => name.includes("linux") && name.endsWith(".tar.gz.sha256"),
  );
  const windows = findAsset(
    release,
    (name) => name.includes("windows") && name.endsWith(".zip"),
  );
  const windowsSha = findAsset(
    release,
    (name) => name.includes("windows") && name.endsWith(".zip.sha256"),
  );

  if (linux) {
    document.querySelectorAll<HTMLAnchorElement>("[data-download-linux]").forEach((el) => {
      el.href = linux.browser_download_url;
      el.setAttribute("download", linux.name);
      const sizeEl = el.querySelector<HTMLElement>("[data-asset-size]");
      if (sizeEl) sizeEl.textContent = formatBytes(linux.size);
    });
  }

  if (linuxSha) {
    document.querySelectorAll<HTMLAnchorElement>("[data-download-linux-sha]").forEach((el) => {
      el.href = linuxSha.browser_download_url;
      el.classList.remove("hidden");
    });
  }

  if (windows) {
    document.querySelectorAll<HTMLAnchorElement>("[data-download-windows]").forEach((el) => {
      el.href = windows.browser_download_url;
      el.setAttribute("download", windows.name);
      const sizeEl = el.querySelector<HTMLElement>("[data-asset-size]");
      if (sizeEl) sizeEl.textContent = formatBytes(windows.size);
    });
  }

  if (windowsSha) {
    document.querySelectorAll<HTMLAnchorElement>("[data-download-windows-sha]").forEach((el) => {
      el.href = windowsSha.browser_download_url;
      el.classList.remove("hidden");
    });
  }
}

function getCachedRelease(): GitHubRelease | null {
  try {
    const raw = sessionStorage.getItem(RELEASE_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { timestamp: number; data: GitHubRelease };
    if (
      parsed &&
      typeof parsed.timestamp === "number" &&
      Date.now() - parsed.timestamp < RELEASE_CACHE_TTL_MS &&
      parsed.data &&
      typeof parsed.data.tag_name === "string"
    ) {
      return parsed.data;
    }
  } catch {
    // Ignore storage/parse errors
  }
  return null;
}

let pendingReleaseFetch: Promise<GitHubRelease | null> | null = null;

async function loadLatestRelease(): Promise<void> {
  const hasTargets =
    document.querySelector("[data-release-version], [data-download-linux], [data-download-windows]") !== null;
  if (!hasTargets) return;

  const cached = getCachedRelease();
  if (cached) {
    applyRelease(cached);
    return;
  }

  if (!pendingReleaseFetch) {
    pendingReleaseFetch = fetch(RELEASE_API_URL, {
      headers: { Accept: "application/vnd.github+json" },
    })
      .then(async (res) => {
        if (!res.ok) return null;
        const data = (await res.json()) as GitHubRelease;
        if (!data || typeof data.tag_name !== "string" || !Array.isArray(data.assets)) {
          return null;
        }
        try {
          sessionStorage.setItem(
            RELEASE_CACHE_KEY,
            JSON.stringify({ timestamp: Date.now(), data }),
          );
        } catch {
          // Ignore storage quota errors
        }
        return data;
      })
      .catch(() => null)
      .finally(() => {
        pendingReleaseFetch = null;
      });
  }

  const release = await pendingReleaseFetch;
  if (release) {
    applyRelease(release);
  }
}

function syncActiveNav(): void {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  document.querySelectorAll<HTMLAnchorElement>("header nav a[href]").forEach((link) => {
    const href = (link.getAttribute("href") || "").replace(/\/+$/, "") || "/";
    const isDocs = href === "/docs" && (path === "/docs" || path.startsWith("/docs/"));
    const isExact = href === path;
    if (isExact || isDocs) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

function syncMobileMenu(open: boolean): void {
  const menu = document.getElementById("mobile-menu");
  const btn = document.getElementById("mobile-menu-btn");
  if (!menu || !btn) return;
  menu.classList.toggle("hidden", !open);
  btn.setAttribute("aria-expanded", String(open));
}

function initDocsFilter(): void {
  const input = document.querySelector<HTMLInputElement>("[data-docs-filter]");
  if (!input) return;
  const items = Array.from(document.querySelectorAll<HTMLElement>("[data-docs-toc] li"));
  const applyFilter = () => {
    const query = input.value.trim().toLowerCase();
    for (const item of items) {
      const text = (item.textContent || "").toLowerCase();
      item.classList.toggle("hidden", query !== "" && !text.includes(query));
    }
  };
  input.oninput = applyFilter;
}

function handleTabActivation(target: HTMLElement): void {
  const tab = target.closest<HTMLElement>("[role='tab'][data-tab-group]");
  if (!tab) return;
  const group = tab.dataset.tabGroup;
  if (!group) return;
  document
    .querySelectorAll<HTMLElement>(`[role='tab'][data-tab-group="${group}"]`)
    .forEach((other) => {
      other.setAttribute("aria-selected", String(other === tab));
    });
}

async function copyText(text: string): Promise<boolean> {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to execCommand fallback
    }
  }
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.left = "-9999px";
  document.body.appendChild(textarea);
  textarea.select();
  try {
    return document.execCommand("copy");
  } catch {
    return false;
  } finally {
    textarea.remove();
  }
}

document.addEventListener("click", (event) => {
  const target = event.target as HTMLElement | null;
  if (!target) return;

  if (target.closest("[data-theme-toggle]")) {
    cycleTheme();
    return;
  }

  const menuBtn = target.closest<HTMLButtonElement>("#mobile-menu-btn");
  if (menuBtn) {
    const expanded = menuBtn.getAttribute("aria-expanded") === "true";
    syncMobileMenu(!expanded);
    return;
  }

  if (target.closest("#mobile-menu a")) {
    syncMobileMenu(false);
  }

  handleTabActivation(target);

  const copyBtn = target.closest<HTMLButtonElement>("[data-copy]");
  if (copyBtn) {
    const direct = copyBtn.dataset.copy;
    const selector = copyBtn.dataset.copyTarget;
    let text = direct || "";
    if (!text && selector) {
      const sourceEl = document.querySelector<HTMLElement>(selector);
      text = sourceEl?.innerText || sourceEl?.textContent || "";
    }
    text = text.trim();
    if (!text) return;

    const label = copyBtn.querySelector<HTMLElement>("[data-copy-label]");
    const original = label?.textContent || copyBtn.textContent || "Copy";
    void copyText(text).then((ok) => {
      if (!ok) return;
      copyBtn.dataset.copied = "true";
      if (label) {
        label.textContent = "Copied";
      } else {
        copyBtn.textContent = "Copied";
      }
      window.setTimeout(() => {
        delete copyBtn.dataset.copied;
        if (label) {
          label.textContent = original;
        } else {
          copyBtn.textContent = original;
        }
      }, 1500);
    });
  }
});

// React to OS color-scheme changes while in "system" mode
if (window.matchMedia) {
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  media.addEventListener("change", () => {
    if (getStoredTheme() === "system") {
      applyTheme("system");
    }
  });
}

function hydrate(): void {
  applyTheme(getStoredTheme());
  syncActiveNav();
  initDocsFilter();
  void loadLatestRelease();
}

hydrate();

document.addEventListener("htmx:afterSwap", () => {
  syncActiveNav();
  syncMobileMenu(false);
  initDocsFilter();
  void loadLatestRelease();
});

document.addEventListener("htmx:afterSettle", () => {
  applyTheme(getStoredTheme());
  syncActiveNav();
});
