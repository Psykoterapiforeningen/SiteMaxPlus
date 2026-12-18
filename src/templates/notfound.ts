export function renderNotFoundPage(): string {
  return `<section class="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center space-y-5">
  <div class="inline-flex items-center justify-center w-14 h-14 rounded-lg border border-[var(--breeze-border)] bg-[var(--breeze-base)]">
    <img src="/assets/icon.svg" alt="" width="36" height="36" class="w-9 h-9 block">
  </div>
  <h1 class="text-3xl font-bold tracking-tight">Page not found</h1>
  <p class="text-sm text-[var(--breeze-muted)]">
    The page you requested does not exist on this site.
  </p>
  <div class="flex justify-center gap-3 pt-2">
    <a href="/" class="breeze-btn-primary">Back to Home</a>
    <a href="/docs/" class="breeze-btn">Open User Guide</a>
  </div>
</section>
`;
}
