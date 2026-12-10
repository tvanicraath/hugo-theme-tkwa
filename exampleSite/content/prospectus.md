+++
title = "Prospectus"
description = "Responsive embedded PDF reader shortcode demo with desktop toolbar and mobile document-card fallback."
+++

The `pdf` shortcode embeds a responsive `<object>` PDF viewer with **Open PDF** and **Download** actions on desktop, and collapses cleanly into a document card on phones, touch devices, and browsers without inline PDF support. Only pages using `{{</* pdf */>}}` load the `pdf-reader.css` module.

{{< pdf "docs/folio-prospectus.pdf" "Sora Botanical Studio — Folio Prospectus" >}}
