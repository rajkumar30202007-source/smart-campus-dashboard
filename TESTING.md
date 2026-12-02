# Testing Evidence — Smart Campus Dashboard (Lab Experiment 4)

Automated tests in headless Chrome (Playwright). Values are read from computed styles.

## Theme toggle
| Test | Result |
|---|---|
| Default (light system): `data-theme` | light; body bg rgb(244, 246, 251); text rgb(24, 32, 44); header rgb(255, 255, 255) |
| After clicking toggle | dark; body bg rgb(14, 19, 32); text rgb(233, 237, 246); header rgb(24, 32, 51); `aria-pressed`=true; label "Light mode" |
| Persists after reload | dark |
| Toggle back | light |
| System dark preference, no saved choice | dark |

## Modern CSS
| Feature | Result |
|---|---|
| `:has(.badge--urgent)` | Announcements card top border = rgb(180, 35, 24) (danger token #b42318); other cards use the primary colour |
| `:has(.badge--closed)` | Services card left border 4px; Events card 1px |
| `:has(input:checked)` (state) | Clubs card box-shadow before: `rgba(16, 24, 40, 0.08) 0px 1px 2px 0px`; after joining two clubs: `rgb(44, 67, 200) 0px 0px 0px 2px, rgba(16, 24, 40, 0.08) 0px 1px 2px 0px`; row background rgb(232, 236, 251); status "You have joined 2 clubs." |
| Container queries (card list columns) | see table below |

| Viewport | Dashboard columns | Announcements card width | Its list columns | Events card width | Its list columns | Horizontal scroll |
|---|---|---|---|---|---|---|
| 360px | 1 | 328px | 1 | 328px | 1 | none |
| 768px | 2 | 707px | 3 | 341px | 1 | none |
| 1280px | 3 | 1200px | 3 | 384px | 1 | none |

## Motion
| Test | Result |
|---|---|
| Normal motion | `animation-name: card-rise`, duration 0.5s, staggered delays 0s, 0.07s, 0.14s, 0.21s, 0.28s, 0.35s, 0.42s |
| Animated properties | opacity, transform only (7 animations) |
| `prefers-reduced-motion: reduce` | `animation-name: none`; transition duration 1e-05s |

## Contrast (WCAG 2.2 AA: 4.5:1 text), measured from computed colours
| Element | Light | Dark |
|---|---|---|
| Card heading | 16.38:1 | 13.85:1 |
| Card list text | 16.38:1 | 13.85:1 |
| Muted text (hero) | 6.42:1 | 6.57:1 |
| Muted text (dining times) | 7.57:1 | 7.86:1 |
| Link ("View all events") | 7.65:1 | 7.80:1 |
| Date text (time) | 7.65:1 | 7.80:1 |
| Urgent badge | 5.58:1 | 6.64:1 |
| Open badge | 6.76:1 | 9.60:1 |
| Closed badge | 6.57:1 | 7.94:1 |
| Nav link | 7.57:1 | 7.86:1 |
| Theme button text | 16.38:1 | 13.85:1 |
| Brand mark (on primary) | 7.65:1 | 8.91:1 |
| Footer text | 7.57:1 | 7.86:1 |

Console / page errors: 0.
