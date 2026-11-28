# wp-build — AUCENZA WordPress build (source of truth)

Built with the wp-blockwright workflow. Everything deployed to aucenza.com has its canonical copy here.

| Folder | What |
|---|---|
| themes/aucenza | Child theme of Twenty Twenty-Five: tokens, header, mobile menu, templates. See its AGENTS.md / DESIGN.md. |
| plugins/aucenza-blocks | Page sections as editable SCF blocks. See its AGENTS.md. |
| tools/theme-source.json + build-child.py | Token source and the generator that writes theme.json and re-points parent templates. |
| tools/auc-ops | Build helper plugin (the MCP connection has no execute-php): runs fixed tasks from tasks.json on activation. |
| reference/twentytwentyfive | Read-only copy of the parent theme (v1.5) the generator reads. |

Deploy: commit + push, then run the `deploy` task in auc-ops with the commit SHA (it pulls this public repo's tarball).
