# AUCENZA child theme — notes for agents

Child of Twenty Twenty-Five. Built with the wp-blockwright workflow. Site: aucenza.com (staging), reached through the
Cowboy MCP server (`aucenza_com`). There is no execute-php: files go up with `wp_write_file`, one-off PHP runs through
the `auc-ops` helper plugin (wp-build/tools/auc-ops: put tasks in tasks.json, activate, read report.json, deactivate).

## What lives where
| File | Kind | Notes |
|---|---|---|
| theme.json | GENERATED | from wp-build/tools/theme-source.json by `python3 wp-build/tools/build-child.py`. Never edit by hand. |
| templates/*.html, parts/*.html (except below) | GENERATED | parent copies with slugs re-pointed |
| patterns/* (except below) | GENERATED | only the parent patterns the templates use, namespace aucenza/ |
| styles/blocks, styles/sections | GENERATED | parent block-style partials, slugs re-pointed |
| templates/front-page.html | HAND-BUILT | header + post-content + footer |
| parts/header.html → patterns/header-default.php | HAND-BUILT | logo, Main menu, Newsletter button |
| parts/navigation-overlay.html → patterns/navigation-overlay.php | HAND-BUILT | full-screen mobile menu (WP 7.0 overlay part) |
| style.css | HAND-BUILT | resets, button variants, header + overlay CSS. Every rule has a "why" comment. |
| functions.php | HAND-BUILT | enqueues, hides parent style variations, removes parent demo patterns |
| assets/js/frame.js | HAND-BUILT | header hairline on scroll; overlay #anchor fix |
| assets/fonts | static | self-hosted Cormorant Garamond + DM Sans (latin, variable) |

Page sections are NOT here: they are blocks in the AUCENZA Blocks plugin (wp-content/plugins/aucenza-blocks).

## Rules
- Tokens only (`--wp--preset--*`, `--wp--custom--*`); role names from DESIGN.md. Never name a preset text/background/link/border.
- Prefix `auc` everywhere: classes `auc-…`, block namespace `auc/…`, PHP `auc_…`, reset selector `[class*="auc-"]`.
- Don't reformat block markup in patterns/templates once it works (the editor compares it exactly).
- Before re-deploying a part, check for a `wp_template_part` DB copy (owner edits win over files) and tell the owner.
- After a parent theme update: refresh wp-build/reference/twentytwentyfive, re-run build-child.py (it fails on leftover parent slugs).
- Header Navigation blocks have no `ref`: they use the newest published wp_navigation ("Main menu", id 84).
