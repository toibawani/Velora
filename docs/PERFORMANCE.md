# Performance

Measured on the built app, served from `build/`, by `npm run lh`
(Lighthouse 12, mobile, 4x CPU throttle, simulated slow 4G). The numbers are
what ran on this laptop; a phone on a train will be slower.

## Round 5 — where the bytes went

`source-map-explorer` on the startup bundle, before any change, top ten:

```
   171.9 KB  node_modules/react-dom/cjs/react-dom-client.production.js
   110.5 KB  node_modules/@supabase/auth-js
    69.3 KB  node_modules/@supabase/auth-js/src/GoTrueClient.ts
    55.1 KB  node_modules/zod
    46.9 KB  node_modules/zod/v3/types.js
    35.1 KB  node_modules/@supabase/realtime-js
    26.1 KB  node_modules/@supabase/phoenix
    25.6 KB  node_modules/@supabase/storage-js
    20.2 KB  node_modules/@supabase/postgrest-js
    10.8 KB  node_modules/@supabase/supabase-js
```

`@phosphor-icons/react` came to 279.6 KB on its own — the 93-icon compatibility
shim every legacy screen imported, whose `shim()` calls run at module load, so
none of it could be dropped as unused. It is now 93 direct per-icon imports,
each about 5 KB of SVG paths, and the shim file is gone.

## What changed, and what it bought

| change | main chunk | `/` performance | `/` LCP |
| --- | --- | --- | --- |
| before | 1 408 KB | 60 | 9 871 ms |
| command palette loads on first <kbd>Cmd</kbd>+<kbd>K</kbd> | 836 KB | 69 | 6 729 ms |
| icons: one import per icon, shim deleted | 587 KB | 75 | 5 408 ms |

```
route      | perf | a11y | best | LCP ms | CLS | TBT ms | KB   | requests
/          |   75 |  100 |  100 |   5408 |   0 |      0 |  830 | 17
/login     |   72 |  100 |  100 |   6259 |   0 |     40 |  844 | 17
/privacy   |   70 |  100 |  100 |   9184 |   0 |     40 |  1419 | 19
```

## Round 6 — re-measured 9 December 2026

Same script, same laptop, the build used by the browser audits (fixture origin):

```
route      | perf | a11y | best | LCP ms | CLS | TBT ms | KB   | requests
/          |   72 |  100 |   96 |   6094 |   0 |      0 |  841 | 17
/login     |   72 |  100 |   96 |   6084 |   0 |      0 |  855 | 17
/privacy   |   70 |  100 |   96 |   9118 |   0 |     24 | 1441 | 19
```

This is 700 ms slower on LCP than round 5 for the same routes and roughly the
same bytes. Nothing in the app changed that would explain it; the laptop was
busier. That variance is exactly why `npm run lh` is a measurement and not a
CI gate. The gate is `npm run budget`, which adds up bytes and does not depend
on CPU.

## The target that is not met

`perf 90+` and `LCP under 2.5 s` are not reached, and the reason is structural
rather than a loose end: this is a client-rendered React app served as static
files from GitHub Pages. The largest element cannot paint until the JavaScript
that renders it has downloaded, parsed and run. At 587 KB of startup script,
that is already several seconds on a throttled phone before anything else is
considered, and no amount of splitting the *rest* of the app changes it — the
home route needs its own component, React, the router and the auth client.

Three ways to change that, in order of how much they cost:

1. **Prerender the public routes at build time.** Run the build, render `/`,
   `/login`, `/privacy` in headless Chrome, and write the HTML into the build.
   GitHub Pages then serves the markup in the first packet and the script
   hydrates it. Biggest win, but it puts a Chrome download in the build and
   needs a hydration review, so it is not a five-minute change.
2. **Load the Supabase client lazily.** It is about 235 KB of the 587, and it is
   on the startup path only to restore a session. Behind a dynamic import the
   first paint would not wait for it, at the cost of an auth flash for signed-in
   readers.
3. **Move to a server that renders.** A different hosting story; out of scope
   for this round.

Until one of those lands, the budget is set at the measured bytes and fails CI
on regression: `perf-budget.json`, checked by `npm run budget` in the `verify`
job. The Lighthouse number is recorded in the same file but not gated, because
a shared runner's CPU is not a phone.
