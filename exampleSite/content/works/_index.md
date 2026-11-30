+++
title = "Works & Publications"
description = "Selected monographs, prints, and algorithmic studies."
+++

Selected works demonstrating the universal `entry` card, deep-linkable `#id` auto-expansion (try linking directly to `#bezier-botany`), `collapsible`, and `spoiler` shortcodes.

{{< entry id="bezier-botany" title="Exact De Casteljau Subdivision for Parametric Corner Flora" meta="Sora Takahashi and Mina Lindqvist" links="Monograph 2026 · [Folio IV](field-notes/) · [Notes](../notes/botanical-systems/)" label="abstract" >}}
Given a quadratic Bézier stem $Q(t) = (1-t)^2 P_0 + 2t(1-t) P_1 + t^2 P_2$, subdividing at $t_b$ yields an exact sub-curve terminating cleanly at the final base leaf with zero numerical drift.

As a reader scrolls, a secondary tip segment extends via `pathLength="1"` and unfurls up to four staggered buds anchored at their stem axils.
{{< /entry >}}

{{< entry id="rag-grain" title="Zero-JS Monochrome Cotton Rag Textures" meta="Sora Takahashi" links="Studio Note 2026" label="details" >}}
Tiled SVG `<feTurbulence>` combined with a luminance-stretching `<feColorMatrix>` eliminates chromatic RGB noise while avoiding full-viewport scroll rasterization overhead.
{{< /entry >}}

{{< spoiler "Colophon & Paper Stock Notes" >}}
Set in native OS serif and sans stacks with a fluid `clamp()` modular scale (`--step--1` through `--step-4`) and a comfortable `65ch` reading measure.
{{< /spoiler >}}
