+++
title = "Zero-Dependency Typography & Build-Time MathML"
date = 2026-03-18
description = "Why compiling equations at build time and using native OS stacks keeps sites fast for decades."
toc = true
tags = ["typography", "mathml", "hugo"]
+++

## Native Build-Time MathML

Modern browsers render native HTML5 `<math>` elements directly with zero JavaScript payload:

$$
\sum_{k=1}^{n} k^2 = \frac{n(n+1)(2n+1)}{6}
$$

Inline formulas such as $\mathcal{O}(n \log n)$ align effortlessly with surrounding copy.

## Syntax Highlighting via Chroma Classes

Setting `noClasses = false` in `hugo.toml` lets TKWA switch code highlighting smoothly between the Light Archive and Botanical Dark palettes:

```css
:root {
  --accent-primary: #027a56;
  --accent-secondary: #9d3072;
}
```

## Progressive Disclosures

Even with JavaScript disabled, native `<details>` disclosures remain fully usable and animate in supporting browsers via `interpolate-size: allow-keywords`.
