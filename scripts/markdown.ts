import { Marked, type Tokens } from "marked";

export interface TocItem {
  level: 2 | 3;
  text: string;
  id: string;
}

export interface RenderedDoc {
  title: string;
  html: string;
  toc: TocItem[];
}

export const GITHUB_REPO = "https://github.com/Psykoterapiforeningen/SMaxPlus";
export const GITHUB_BLOB_MAIN = `${GITHUB_REPO}/blob/main`;

export function escapeHtml(input: string): string {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function stripInlineMarkdown(text: string): string {
  return text
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[*_~]+/g, "")
    .replace(/<[^>]+>/g, "")
    .trim();
}

export function slugifyHeading(raw: string): string {
  const plain = stripInlineMarkdown(raw)
    .toLowerCase()
    .replace(/&[a-z0-9#]+;/gi, "")
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
  return plain || "section";
}

function rewriteDocHref(href: string, sourceFile: string): string {
  const trimmed = href.trim();
  if (
    trimmed.startsWith("http://") ||
    trimmed.startsWith("https://") ||
    trimmed.startsWith("mailto:") ||
    trimmed.startsWith("#") ||
    trimmed.startsWith("/")
  ) {
    return trimmed;
  }

  const hashIdx = trimmed.indexOf("#");
  const pathPart = hashIdx >= 0 ? trimmed.slice(0, hashIdx) : trimmed;
  const hashPart = hashIdx >= 0 ? trimmed.slice(hashIdx) : "";

  const normalized = pathPart.replace(/^\.\//, "");

  if (normalized === "USER_GUIDE.md" || normalized.endsWith("/USER_GUIDE.md")) {
    return `/docs/${hashPart}`;
  }
  if (
    normalized === "TROUBLESHOOTING.md" ||
    normalized.endsWith("/TROUBLESHOOTING.md")
  ) {
    return `/docs/troubleshooting/${hashPart}`;
  }
  if (normalized === "../../README.md") {
    if (hashPart === "#install") return "/install/";
    if (hashPart === "#requirements") return "/install/#requirements";
    return `${GITHUB_REPO}${hashPart}`;
  }

  // Resolve relative to docs/user/<sourceFile> inside the SMaxPlus repository
  const resolved = new URL(trimmed, `https://example.com/docs/user/${sourceFile}`);
  return `${GITHUB_BLOB_MAIN}${resolved.pathname}${resolved.hash}`;
}

export function renderMarkdownDoc(markdown: string, sourceFile: string): RenderedDoc {
  const toc: TocItem[] = [];
  const usedSlugs = new Map<string, number>();
  let docTitle = sourceFile.replace(/\.md$/i, "");
  let seenH1 = false;

  const uniqueSlug = (rawText: string): string => {
    const base = slugifyHeading(rawText);
    const count = usedSlugs.get(base) ?? 0;
    usedSlugs.set(base, count + 1);
    return count === 0 ? base : `${base}-${count}`;
  };

  const marked = new Marked({
    gfm: true,
    breaks: false,
  });

  marked.use({
    renderer: {
      heading(token: Tokens.Heading) {
        const inner = this.parser.parseInline(token.tokens);
        const plain = stripInlineMarkdown(token.text);
        if (token.depth === 1 && !seenH1) {
          seenH1 = true;
          docTitle = plain;
          return `<h1>${inner}</h1>\n`;
        }
        const id = uniqueSlug(token.text);
        if (token.depth === 2 || token.depth === 3) {
          toc.push({ level: token.depth, text: plain, id });
        }
        const anchor = `<a class="heading-anchor" href="#${id}" aria-label="Link to ${escapeHtml(plain)}">#</a>`;
        return `<h${token.depth} id="${id}">${inner}${anchor}</h${token.depth}>\n`;
      },

      code(token: Tokens.Code) {
        const lang = (token.lang || "text").trim().split(/\s+/)[0] || "text";
        const codeId = `code-${Math.random().toString(36).slice(2, 9)}`;
        const escaped = escapeHtml(token.text);
        return [
          `<div class="breeze-code-block">`,
          `<div class="flex items-center justify-between px-3 py-1.5 border-b border-[var(--breeze-border-subtle)] bg-[var(--breeze-alt-base)] text-xs text-[var(--breeze-muted)]">`,
          `<span class="font-mono">${escapeHtml(lang)}</span>`,
          `<button type="button" class="copy-btn" data-copy-target="#${codeId}"><span data-copy-label>Copy</span></button>`,
          `</div>`,
          `<pre id="${codeId}"><code>${escaped}</code></pre>`,
          `</div>`,
        ].join("\n");
      },

      table(token: Tokens.Table) {
        const header = token.header
          .map((cell) => `<th>${this.parser.parseInline(cell.tokens)}</th>`)
          .join("");
        const rows = token.rows
          .map(
            (row) =>
              `<tr>${row
                .map((cell) => `<td>${this.parser.parseInline(cell.tokens)}</td>`)
                .join("")}</tr>`,
          )
          .join("\n");
        return `<div class="table-wrap"><table><thead><tr>${header}</tr></thead><tbody>${rows}</tbody></table></div>\n`;
      },

      link(token: Tokens.Link) {
        const href = rewriteDocHref(token.href || "", sourceFile);
        const isExternal = href.startsWith("http://") || href.startsWith("https://");
        const titleAttr = token.title ? ` title="${escapeHtml(token.title)}"` : "";
        const targetAttr = isExternal
          ? ` target="_blank" rel="noopener noreferrer"`
          : "";
        const text = this.parser.parseInline(token.tokens);
        return `<a href="${escapeHtml(href)}"${titleAttr}${targetAttr}>${text}</a>`;
      },
    },
  });

  const html = marked.parse(markdown) as string;
  return { title: docTitle, html, toc };
}
