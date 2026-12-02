## Smart Campus Dashboard: theming, dark mode and modern CSS

### What changed
- **Design tokens**: `--primary-color`, `--bg-color`, `--card-bg`, `--text-color`, `--border-color`, spacing/radius/shadow tokens in `:root`
- **Light/dark toggle**: `data-theme` on `<html>`, only the tokens change; saved in `localStorage`, follows system preference, applied before first paint (no flash); `aria-pressed` state
- **Dashboard**: 7 cards (announcements, events, clubs, services, deadlines, study spaces, dining) in a responsive grid
- **`:has()`**: urgent/closed content styling, highlight on checked club, card-level focus ring, de-emphasise other cards on hover
- **Container queries**: card lists switch to 2 then 3 columns based on the card's own width
- **Motion**: hover lift, staggered fade-up entrance using only `transform` and `opacity`; `prefers-reduced-motion` removes animation and movement
- **Performance note**: see `PERFORMANCE.md` (CLS 0, no long tasks, about 17 KB total)

### Testing
- [x] Theme toggle, persistence, system preference (see `TESTING.md`)
- [x] `:has()`, container-query and reduced-motion behaviour verified from computed styles
- [x] Contrast in both themes at least 5.5:1 for text
- [x] 360, 768, 1280 px: no horizontal scroll; no console errors
- [ ] Manual check with a screen reader (add notes)

### Screenshots
Attach light/dark screenshots from the PDF report.
