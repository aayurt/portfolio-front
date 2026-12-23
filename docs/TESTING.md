# Testing — portfolio-front

Testing policy enforced (advisory) through `mcp-rules.json`.

## Requirements

1. **Shared logic ships tests.** Changes to `src/lib/**` and
   `src/utils/**` must add/update `*.test.ts(x)` (severity: warning).
2. **UI routes need manual verification.** No jsdom suite exists yet;
   verify with `pnpm build` + `pnpm start` and curl the touched routes.
3. **No skipped tests.** `describe.skip` / `it.skip` forbidden in landed code.
4. **Behavior over implementation.** Assert outputs and side effects.

## Running

```bash
pnpm lint          # next lint — must pass
pnpm build         # next build (standalone) — must pass
# manual smoke (admin owns 3000; run the front on 3002):
pnpm start -p 3002 &
for path in / /work /research /cv /blog; do
  curl -s -o /dev/null -w "$path %{http_code}\n" "http://localhost:3002$path"
done
curl -s -o /dev/null -w "/about %{http_code} -> %{redirect_url}\n" "http://localhost:3002/about"
curl -s -o /dev/null -w "/academic %{http_code} -> %{redirect_url}\n" "http://localhost:3002/academic"
curl -s "http://localhost:3002/api/search?q=test" | head -c 500
```

Also check `/` at 1440×900 and 390×844 for console errors and horizontal
overflow, and confirm the primary nav links resolve on mobile.

## Coverage

No numeric gate. Each new behavior in `lib`/`utils` needs at least one
test that would fail without it. When adding a test runner, update this
file and `mcp-rules.json` (`requireTest` severity → `error`).
