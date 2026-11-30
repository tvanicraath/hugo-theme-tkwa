+++
title = "Field Notes — Folio IV"
date = 2026-04-12
description = "Spotlight monograph demonstrating book reading mode, laid paper grain, responsive gallery, credits, and scroll-growing branches."
cover = "images/folio-cover.svg"
heading = "Folio IV"
subtitle = "Botanical Field Notes"
meta = "Spring Edition · 2026"
status = "Edition open — 40 numbered prints"
subheader = "Lead Curator"
subheaderText = "Sora Takahashi"
readingMode = "book"
spacing = "relaxed"

[branch]
  position = "both"
  leaves = 8
  size = 24
  growth = 22
  buds = 3

[paper]
  grain = "laid"
  opacity = 0.06
+++

In **book reading mode**, the prose column narrows to `62ch` in optical serif typography with generous `1.78` leading and gentle hyphenation, while technical tables, code blocks, and collaborator badges retain their crisp sans and monospace voices.

## Plates

{{< gallery cols="2" >}}
{{< figure src="images/plate-1.svg" caption="Plate I — Subdivided stem and three-tone leaf geometry." >}}
{{< figure src="images/plate-2.svg" caption="Plate II — Control polygon and harmonic inflection." >}}
{{< /gallery >}}

## Collaborators

Prepared alongside {{< credit name="Mina Lindqvist" meta="Printmaker" link="https://example.org/" image="images/portrait.svg" pill=true >}} with archival support from:

{{< credit name="Sora Takahashi" meta="ID-01 · Layout" link="https://example.org/" image="images/portrait.svg" >}}
{{< credit name="Mina Lindqvist" meta="ID-02 · Paper" link="https://example.org/" image="images/portrait.svg" >}}
{{< credit name="Kenji Sato" meta="ID-03 · Plates" link="https://example.org/" image="images/portrait.svg" >}}
{{< credit name="Anya Verma" meta="ID-04 · Proofs" link="none" image="images/portrait.svg" >}}

## Sub-Linear Disclosure Timing

The collapsible duration scales with $\sqrt{h}$ so short notes feel crisp while tall abstracts glide smoothly:

$$
T_{\text{open}}(h) = \operatorname{clamp}\!\left(180,\; 520,\; 115 + 12\sqrt{h}\right), \qquad T_{\text{close}}(h) = 0.72\, T_{\text{open}}(h)
$$

```python
def bezier_point(p0, p1, p2, t):
    u = 1.0 - t
    return u * u * p0 + 2 * u * t * p1 + t * t * p2
```

{{< collapsible id="printing-specs" title="Press Specifications" label="inspect specs" >}}
| Parameter | Value |
| :--- | :--- |
| Stock | 300 gsm cotton rag (laid grain) |
| Ink | Pine evergreen (`#027a56`) & muted plum (`#9d3072`) |
| Dimensions | 210 × 297 mm |
{{< /collapsible >}}

{{< back "works" "all works" >}}
