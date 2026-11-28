# AUCENZA Blocks — notes for agents

Page sections as SCF blocks (block.json with an "acf" key, blockVersion 3, inline editing). One folder per block in /blocks.

- Deploy: write each file with the Cowboy MCP `wp_write_file` (no zip path here), bump `Version` + block.json `version`.
- Field groups are local JSON in blocks/<name>/fields/ (read-only in the dashboard). FIELD KEYS ARE THE CONTRACT with
  saved page data: never change a key once a page uses it.
- Page data: write with `wp_edit_blocks` (server serialises), attributes.data in SCF's flattened format
  (`name: value`, `_name: field_key`, repeaters as count + `name_N_sub`).
- Escape every field at the point of output. Inline-editing attributes only when $is_preview.
- assets/common.css: box-sizing reset, `.auc-section` margin reset, `.auc-container`, shared helpers. Buttons come from
  theme.json (`wp-element-button`), not from here.

| Block | Fields |
|---|---|
| auc/hero (Hero) | image, slides (gallery), ticker (repeater: text), title_before, title_accent, title_after, lead, primary_link, secondary_link, note_number, note_text |
