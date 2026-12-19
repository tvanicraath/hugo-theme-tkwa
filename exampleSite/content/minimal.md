+++
title = "Minimal Zero-Bloat Page"
description = "Disables branch and paper overlays to verify 0-byte per-page tree-shaking."
branch = false
paper = false
search = false
+++

This page disables `[branch]`, `[paper]`, and `search` via front matter shorthands (`branch = false`, `paper = false`, `search = false`) and contains no code blocks, galleries, PDFs, or `<details>` disclosures.

Only the five compact core CSS layers compile into this page's stylesheet — zero bytes of `botanical.css`, `paper.css`, `chroma.css`, `collapsibles.css`, `spotlight.css`, `gallery.css`, `pdf-reader.css`, `archive.css`, `reading-modes.css`, or `search.css` are emitted.
