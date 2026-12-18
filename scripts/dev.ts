import http from "node:http";
import { existsSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const DIST = path.join(ROOT, "dist");
const PORT = Number(process.env.PORT || 4173);
const HOST = process.env.HOST || "127.0.0.1";

const MIME: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8",
};

function resolveFile(urlPath: string): { file: string; status: number } {
  const clean = decodeURIComponent(urlPath.split("?")[0] || "/");
  const safe = path.normalize(clean).replace(/^(\.\.(\/|\\|$))+/, "");
  let candidate = path.join(DIST, safe);

  if (existsSync(candidate) && statSync(candidate).isDirectory()) {
    candidate = path.join(candidate, "index.html");
  } else if (!path.extname(candidate) && existsSync(path.join(candidate, "index.html"))) {
    candidate = path.join(candidate, "index.html");
  }

  if (existsSync(candidate) && statSync(candidate).isFile()) {
    return { file: candidate, status: 200 };
  }

  return { file: path.join(DIST, "404.html"), status: 404 };
}

const server = http.createServer((req, res) => {
  const { file, status } = resolveFile(req.url || "/");
  if (!existsSync(file)) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Not found");
    return;
  }
  const ext = path.extname(file).toLowerCase();
  res.writeHead(status, {
    "Content-Type": MIME[ext] || "application/octet-stream",
    "Cache-Control": "no-cache",
  });
  res.end(readFileSync(file));
});

server.listen(PORT, HOST, () => {
  console.log(`SiteMaxPlus serving dist/ at http://${HOST}:${PORT}`);
});
