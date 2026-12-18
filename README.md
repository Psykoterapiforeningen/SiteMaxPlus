# SiteMaxPlus

Official static website for [SMaxPlus](https://github.com/Psykoterapiforeningen/SMaxPlus), served at `smp.insanitysmp.dk` and `smp.gameoggoon.org`.

Built with a minimal zero-framework TypeScript static generator, **Tailwind CSS v4**, self-hosted **HTMX**, and **esbuild**. Styled directly after SMaxPlus's KDE Breeze Light and Dark palettes.

## Development & Build

```bash
npm ci
npm run typecheck
npm run build
npm run dev
```

`npm run dev` serves the generated `dist/` directory at `http://127.0.0.1:4173`.

### Live Docs Sync

`USER_GUIDE.md` and `TROUBLESHOOTING.md` are **never** committed in this repository. At build time, `scripts/build.ts` fetches them live from:

- `https://raw.githubusercontent.com/Psykoterapiforeningen/SMaxPlus/main/docs/user/USER_GUIDE.md`
- `https://raw.githubusercontent.com/Psykoterapiforeningen/SMaxPlus/main/docs/user/TROUBLESHOOTING.md`

For offline local testing, point `SMAXPLUS_DOCS_DIR` at a local `SMaxPlus/docs/user` directory:

```bash
SMAXPLUS_DOCS_DIR=/path/to/SMaxPlus/docs/user npm run build
```

## GitHub Pages

Pushes to `main` automatically build and deploy the site to GitHub Pages via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) using the custom domain in [`public/CNAME`](public/CNAME) (`smp.insanitysmp.dk`).

Point DNS for `smp.insanitysmp.dk` with a `CNAME` record:

| Type | Name | Target |
| --- | --- | --- |
| `CNAME` | `smp` | `psykoterapiforeningen.github.io` |

Once DNS propagates, enable **Enforce HTTPS** in the repository's **Settings → Pages**.

## Self-Hosting (Nginx / Docker)

### Bare-metal Nginx

Build `dist/` and deploy it to `/usr/share/nginx/html` with [`deploy/nginx.conf`](deploy/nginx.conf) (configured for both `smp.insanitysmp.dk` and `smp.gameoggoon.org`). Put TLS termination (e.g., Certbot or a reverse proxy) in front of port `80`.

### Docker

```bash
docker build -t sitemaxplus .
docker run -d --name sitemaxplus -p 80:80 sitemaxplus
```

## License

[GPL-3.0](LICENSE.txt)
