+++
title = "Prospectus"
description = "Responsive embedded PDF reader shortcode demo with desktop toolbar and mobile document-card fallback."
+++

The `pdf` shortcode embeds a responsive `<object>` PDF viewer with a leafy titlebar pill (clickable title to open in a new tab, build-time file size, and minimal download icon) on desktop, collapsing cleanly to just the pill on phones, touch devices, and browsers without inline PDF support. Only pages using `{{</* pdf */>}}` load the `pdf-reader.css` module.

{{< pdf "docs/folio-prospectus.pdf" "Sora Botanical Studio — Folio Prospectus" >}}
