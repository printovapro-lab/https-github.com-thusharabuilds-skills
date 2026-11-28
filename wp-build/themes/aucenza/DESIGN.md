# AUCENZA design system

Brand: Obsidian Black #171717, Warm Ivory #F6F2EA, Champagne Gold #C5A46D, Soft Taupe #B8AA98, Pure White #FFFFFF.
Fonts: Cormorant Garamond (headings, 300–600 + italic), DM Sans (body, 300–600). Body 17px / 1.7, weight 300.

## Colours (slug → hex → role)
| Slug | Hex | Use |
|---|---|---|
| surface | #FFFFFF | page ground, header, cards |
| surface-soft | #F6F2EA | hero and soft section grounds (Warm Ivory) |
| surface-deep | #E9E1D4 | photo placeholder, pale wood band |
| surface-warm | #F8EADF | warm wash section ground |
| ink | #171717 | headings and body text on light grounds |
| ink-muted | #5E5850 | intro text, menu links, meta |
| ink-subtle | #B8AA98 | Soft Taupe: inactive dots, quiet borders (not for text) |
| line | #E4DDD1 | hairline dividers |
| dark | #333333 | dark ground (footer) |
| dark-muted | #D9D2C7 | text on dark |
| accent | #C5A46D | Champagne Gold: hairlines, focus ring, card border, big numbers (not for small text) |
| accent-soft | #E8DBC5 | pale gold hover fill |
| accent-strong | #A47A3A | button gradient start |
| accent-deep | #82602D | gold text on light, button gradient end, outline button text |
| accent-hover | #6D5129 | button hover gradient end |
| error | #8A2E22 | form errors |

Text on light grounds: ink, ink-muted, accent-deep. Text on dark: surface, dark-muted.

## Type scale
xs 13 · sm 14 (buttons, menu) · md 17 (body) · lg 19 · xl 22–26 (h3, intro) · xxl 28–36 (mobile menu links) ·
xxxl 36–56 (h2, card number) · huge 44–84 (h1) · display 52–120. Hero heading: custom `heroTitle` 46–92px.

## Spacing
1–12 = 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96, 128px. `section` 80–176px fluid (section padding), `gutter` 20–64px fluid (page edge).
Layout: content and wide width 82.5rem (1320px).

## Custom tokens (settings.custom)
headerHeight 4.75rem · radius sm 2px / md 4px / pill · leading tight 1.02 / snug 1.18 / normal 1.5 / relaxed 1.7 ·
tracking tight -0.015em / wide 0.04em / caps 0.16em · ease cubic-bezier(.22,1,.36,1) · duration fast 180 / base 320 / slow 900ms.
Gradients: accent-sheen, accent-sheen-hover. Shadows: glow (buttons), card, menu.

## Buttons
- Default (theme.json elements.button): gold gradient, white text, 2px radius, gold glow; hover darker gradient.
- Outline: core Button "Outline" style, or `wp-element-button is-style-outline` in custom blocks: gold border, deep-gold text, pale gold fill on hover.
- Small: class `auc-button-small`. Mail icon: class `auc-icon-mail` on a Button block.
- Custom blocks add `wp-element-button` to their links so they match core buttons.

## Known gaps
- Not yet compared against the original HTML (Drive folder was private); built from the earlier port on the live site.
- Footer is still the parent's footer (re-coloured) until the footer step.
