+++
title = "Prospectus"
description = "Responsive embedded PDF reader shortcode demo with unified leafy frame and mobile pill fallback."
+++

The `pdf` shortcode frames a responsive `<object>` PDF viewer inside a unified leafy card with a flush titlebar (clickable title to open in a new tab and a minimal download icon) on desktop, collapsing to a compact pill with build-time file size on phones, touch devices, and browsers without inline PDF support. Only pages using `{{</* pdf */>}}` load `pdf-reader.css`.

{{< pdf "docs/folio-prospectus.pdf" "Sora Botanical Studio — Folio Prospectus" >}}
