# Performance Note — Smart Campus Dashboard (Lab Experiment 4)

## Measured (headless Chrome, 1280x900, local file)
| Metric | Result |
|---|---|
| Cumulative Layout Shift (CLS) | 0 (entrance animation causes no layout shift) |
| Largest Contentful Paint | 56 ms |
| Long tasks (> 50 ms) | 0 |
| DOM elements | 114 |
| Click on theme toggle → next painted frame | about 19.6 ms |
| Transfer size (uncompressed) | index.html 6.3 KB, style.css 9.5 KB, script.js 1.5 KB. No libraries, fonts or images |

## What keeps rendering fast
1. **Compositor-only animation.** The entrance animation changes only `opacity` and `transform` (verified from the live animation keyframes), so the browser does not re-run layout or paint for each frame.
2. **No `transition: all`.** Theme and hover transitions list specific properties (colour, border-colour, shadow, transform).
3. **One DOM write for theming.** The toggle sets a single `data-theme` attribute on `<html>`; every colour comes from CSS variables, so there is no per-element JavaScript and no duplicated dark stylesheet.
4. **No flash of the wrong theme.** A tiny inline script in `<head>` applies the saved or system theme before first paint, so there is no re-render when the page loads.
5. **Containment.** `container-type: inline-size` on each card gives layout/style containment, so a card's internal changes do not trigger relayout of the whole page.
6. **Backwards fill-mode** on the entrance animation means no animation is left "running" or holding styles after it finishes.
7. **No `will-change` hints** (they reserve GPU layers permanently); no scroll or resize listeners; hover styles live in CSS only.
8. **Respects the user.** `prefers-reduced-motion` removes the entrance animation, movement and long transitions, which also saves work on low-power devices.
9. **Small payload.** About 17 KB in total, system fonts, no third-party requests.

## Possible further steps
- Minify and compress (gzip/brotli) CSS and JS for production.
- `content-visibility: auto` on long below-the-fold sections if the dashboard grows.
- Lazy-load any future images and set explicit width/height.
