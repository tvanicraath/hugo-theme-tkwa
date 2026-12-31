# TKWA — Minimalist Hugo Theme

**TKWA** is a lean, zero-dependency Hugo theme (**Hugo v0.170+**) inspired by [Tokiwa](https://github.com/heyeshuang/hugo-theme-tokiwa) and designed for academics, writers, photographers, and more. It runs on native Hugo Pipes, CSS custom properties, semantic HTML5 `<details>` disclosures, and build-time MathML (`transform.ToMath`) with zero external runtime dependencies.

| Light Archive | Botanical Dark |
| :---: | :---: |
| ![TKWA Light Archive](images/screenshot.png) | ![TKWA Botanical Dark](images/screenshot-dark.png) |


## Highlights

- **Zero External Dependencies:** No Node.js, npm, Webpack, Tailwind, or CDN scripts/fonts.
- **Universal Sidebar Modes (`profile` & `spotlight`):** Supports persistent personal profile/navigation alongside spotlight sidebars (`cover`, `heading`, `subtitle`, `meta`, `status`, `subheader`, `subheaderText`) for portfolios, albums, exhibitions, books, or courses.
- **Customizable Botanical Branches (`[branch]`):** Parametric inline SVG corner branches whose visibility, corners (`position`), base leaf count (`leaves`), responsive size (`size`), scroll growth (`growth`), and unfurling tip buds (`buds`) cascade with natural overrides across site, section, page type, folder, and individual pages.
- **Cotton Rag Paper Grain (`[paper]`):** Tiled SVG `<feTurbulence>` texture (`cotton`, `laid`, or `fine` presets) with theme-aware `multiply` / `screen` blending so type feels pressed into paper rather than lit on glass.
- **Botanical Light & Dark Themes:** Discreet top-right sun/moon switch with (`localStorage` + `prefers-color-scheme`) and No-JS `@media (prefers-color-scheme: dark)` support.
- **Tree-Shaken, Cache-Friendly Per-Page CSS & JS Modules:** Five small core CSS layers (`01-tokens.css`–`05-botanical-dark.css`) are bundled once (`tkwa-core`), while ten optional CSS modules under `assets/css/modules/` (`botanical.css`, `paper.css`, `spotlight.css`, `collapsibles.css`, `chroma.css`, `gallery.css`, `reading-modes.css`, `pdf-reader.css`, `archive.css`, `search.css`) and optional JS modules (`email-obfuscation.js`, `collapsible-anchor.js`, `scroll-progress.js`, `search.js`, `cover-lightbox.js`) are emitted as individual SHA-384 fingerprinted assets strictly on pages that use them — so shared modules stay browser-cached across page navigations and unused modules emit 0 bytes.
- **Naturalist-Book Micro-Ornaments & Smart Collapsibles:** `entry`, `collapsible`, and `spoiler` shortcodes estimate content height at build time and share one inline-SVG CSS-mask botanical grammar — 6-petal Florette list bullets, dotted-leader Bud-Waist `+/−` toggles, Botanical Caret inline disclosures, and an Elongated Quatrefoil bottom-border colophon.
- **Zero-JS Build-Time MathML:** Compiles `$...$`, `$$...$$`, `\(...\)`, and `\[...\]` into native HTML5 `<math>` at build time.
- **Selective Icons & Local Font Embedding:** Ships 64 monochrome line SVG icons while only icons configured in `[params.social]` are embedded.

---

## Installation

> **Requirement:** **Hugo v0.170.0+** (includes native WebP encoding for raster `profileImage`, `cover`, `figure`, and `credit` images).

### Hugo Module (`go.mod` included)

```toml
[module]
  [[module.imports]]
    path = "github.com/tvanicraath/hugo-theme-tkwa"
```

### Git Submodule

```sh
git submodule add https://github.com/tvanicraath/hugo-theme-tkwa.git themes/tkwa
```

Include TKWA's `[minify]` and `[markup]` blocks in your site's `hugo.toml` (Hugo does not inherit top-level `[markup]` / `[minify]` settings from a theme's `hugo.toml`):

```toml
theme = "tkwa"  # omit this line if installing via [module.imports] above
locale = "en"
enableRobotsTXT = true

[minify]
  minifyOutput = true

[markup]
  [markup.highlight]
    noClasses = false
  [markup.goldmark]
    [markup.goldmark.renderer]
      unsafe = true
    [markup.goldmark.extensions.passthrough]
    enable = true
    [markup.goldmark.extensions.passthrough.delimiters]
      block = [['\[', '\]'], ['$$', '$$']]
      inline = [['\(', '\)'], ['$', '$']]
```

See `exampleSite/` for a complete starter setup.

---

## Configuration Cascade & Customization

Settings for `sidebar`, `statusTitle`, `spacing`, `readingMode`, `mobileTitle`, `search`, `branch`, and `paper` resolve separately in **most-specific-first** order:

1. Page front matter (`+++ ... +++`)
2. Ancestor section `_index.md` front matter (nearest parent section up to site root, excluding home `_index.md`)
3. `[params.types.<type>]` in `hugo.toml`
4. `[params.sections.<section>]` in `hugo.toml`
5. Global `[params]` in `hugo.toml`

Feature maps (`[branch]`, `[paper]`) deep-merge property by property — overriding a single field (such as `growth = 25` or `grain = "laid"` on one long essay) preserves inherited values for all other keys.

### Site Parameters (`[params]`)

| Option | Default | Description |
| :--- | :--- | :--- |
| `themeName` | `"TKWA"` | Theme name displayed in the aside attribution |
| `profileImage` | unset | Path under `assets/` (converted to `2x` Retina WebP) or `static/` |
| `profileImageSize` | `184` | Circular portrait size in px |
| `inlineCSS` | `false` | Emit per-module SHA-384 fingerprinted `<link>` tags for cross-page browser caching (`true` inlines each page's combined CSS in `<head>`) |
| `showAttribution` | `true` | Show attribution line in aside |
| `spacing` | `"default"` | Density rhythm: `"compact"`, `"default"`, or `"relaxed"` |
| `readingMode` | `"default"` | `"default"` (sans prose) or `"book"` (serif monograph prose with hyphenation) |
| `mobileTitle` | `"auto"` | Mobile (`< 860px`) page title visibility: `"auto"` hides titles already highlighted in the main nav (keeps subpage titles visible), `true`/`"show"` always shows, `false`/`"hide"` always hides |
| `sidebar` | auto | `"profile"` or `"spotlight"` shorthand (auto-activates `"spotlight"` when `cover` or `heading` is set), or a `[sidebar]` table (`mode`, `align`, `mobileAlign`, `imageAlign`, `mobileImageAlign`, `sticky`) |
| `statusTitle` | `"Status"` | Heading above `status` in spotlight sidebars (e.g. `"Updates"`, `"Season"`, `"Tour"`) |
| `notFoundHeading` | `"404 — Page Not Found"` | Custom 404 heading |
| `notFoundText` | `"The requested page could not be found."` | Custom 404 body |
| `search` | `false` | Client-side search via `/index.json` (keyboard navigation via `/`, `Escape`, and Arrow keys) |
| `custom_css` | `[]` | Extra stylesheet paths (site-wide or page front matter) |

### Sidebar Options (`[sidebar]` / `[params.sidebar]`)


| Key | Default | Values / Notes |
| :--- | :--- | :--- |
| `mode` | auto | `"profile"` or `"spotlight"` (auto-switches to `"spotlight"` when `cover` or `heading` is set) |
| `align` | `"right"` (`profile`) / `"center"` (`spotlight`) | Desktop sidebar alignment (`>= 860px`): `"left"`, `"center"`, or `"right"` |
| `mobileAlign` | `"center"` | Small-screen single-column alignment (`< 860px`): `"left"`, `"center"`, or `"right"` |
| `imageAlign` | inherits `align` | Optional desktop override for only the profile photo / spotlight cover (`"left"`, `"center"`, `"right"`) |
| `mobileImageAlign` | inherits `mobileAlign` | Optional small-screen override for only the profile photo / spotlight cover (`"left"`, `"center"`, `"right"`) |
| `sticky` | `false` | `true` or `false` — keeps the sidebar sticky while scrolling on desktop (`>= 860px`); also accepts `sticky` / `sidebarSticky` flat aliases |

```toml
[params.sidebar]
  align = "right"
  mobileAlign = "center"
```

### Botanical Branch Options (`[branch]` / `[params.branch]`)

You can write `branch = false` as shorthand to hide the branch, or configure individual keys:

| Key | Default | Values / Notes |
| :--- | :--- | :--- |
| `show` | `true` | Toggle branch rendering |
| `position` | `"both"` | `"both"` (`tl` + `br`), `"all"`, `"top"`, `"bottom"`, `"left"`, `"right"`, `"none"`, single corner (`"top-left"`/`"tl"`, `"top-right"`/`"tr"`, `"bottom-left"`/`"bl"`, `"bottom-right"`/`"br"`), or array like `["tl", "br"]` |
| `leaves` | `7` | Base leaf count (`3`–`11`) |
| `size` | `22` | Viewport width `%` (`8`–`45`, automatically wrapped in responsive `clamp()`) or explicit CSS length (e.g. `"220px"`, `"18vmin"`) |
| `growth` | `11` | Scroll growth percentage (`0`–`40`; `11` starts at ~`90%` scale and grows to `100%`; `0` keeps the branch completely static) |
| `buds` | `2` (`0` if `growth=0`) | Tip buds (`0`–`4`) that unfurl along a growing stem segment as you scroll (`leaves + buds <= 13`) |
| `growAll` | `false` | When `true`, all rendered corners grow on scroll instead of only bottom/trailing corner(s) |

**Example — show branches only on portfolio works, with extra scroll growth on long pieces:**

```toml
# Global: off by default
[params.branch]
  show = false

# Turn a calm branch on for a specific section
[params.sections.works.branch]
  show = true
  position = "bottom-right"
  leaves = 5
  size = 18
  growth = 0
```

Then inside a long essay or retrospective:

```toml
+++
title = "Retrospective"
[branch]
  position = "both"
  leaves = 8
  size = 24
  growth = 22
  buds = 2
+++
```

### Cotton Rag Paper Grain Options (`[paper]` / `[params.paper]`)

Setting any property of `[paper]` key implies `show = true`:

| Key | Default | Values / Notes |
| :--- | :--- | :--- |
| `show` | `false` | Toggle paper grain rendering (`false` emits 0 HTML/CSS bytes) |
| `grain` | `"cotton"` | `"cotton"` (`"rag"`), `"laid"` (`"washi"`, `"linen"`), or `"fine"` (`"vellum"`) |
| `opacity` | theme token | `0.01`–`0.25` (defaults to `0.055` light with `multiply` blend / `0.075` dark with `screen` blend) |

---

## Front Matter Keys (Spotlight Pages)

Pages setting `cover` or `heading` (or `sidebar = "spotlight"`) switch the sidebar  to spotlight mode. Spotlight pages automatically compose a clean plain-text `<title>` from `heading` + `subheader`/`subtitle` if `title` is omitted, and spotlight `_index.md` branch bundles suppress the default archive list unless `showList = true` is set:

- `cover` — Resource or asset image path (resolved via page → parent → grandparent → global `assets/`, converted to WebP with explicit dimensions; supports SVG/GIF as-is)
- `heading`, `subtitle`, `meta` — Stacked typography in the sidebar (supports inline Markdown + MathML)
- `status`, `statusTitle` — Highlighted status callout block
- `subheader`, `subheaderText` — Secondary sidebar callout block

---

## Custom Fonts (`[params.fonts]`)

TKWA uses native OS font stacks by default. Override `sans`, `serif`, or `mono` either with a plain CSS font-family stack string or with self-hosted font files (`woff2`, `woff`, `otf`, `ttf` under `assets/`):

```toml
[params.fonts]
  serif = '"Newsreader", Georgia, serif'

  [[params.fonts.sans]]
    family = "Inter"
    src = "fonts/inter-regular.woff2"
    weight = 400
    # embed = true   # optional inline base64 data URI
```

---

## Social Icons (`[params.social]`)

TKWA includes 64 monochrome line SVG icons and embeds **only** the keys you set in `[params.social]` (unused icons add **0 bytes** to your built site):

- **Social & Microblogging:** `bluesky` (`bsky`), `discord`, `facebook` (`fb`), `instagram` (`ig`), `mastodon`, `messenger`, `pixelfed`, `qq`, `reddit`, `signal`, `snapchat`, `telegram` (`tg`), `threads`, `tiktok`, `tumblr`, `twitter`, `wechat`, `weibo`, `whatsapp`, `x`, `xing`, `zhihu`
- **Academic & Research:** `arxiv`, `dblp`, `googlescholar` (`scholar`, `google-scholar`), `orcid`, `researchgate`, `semanticscholar` (`semantic-scholar`)
- **Developer & Open Source:** `codeberg`, `codepen`, `github` (`gh`), `gitlab`, `keybase`, `matrix`, `product-hunt` (`producthunt`), `slack`, `sourcehut`, `stack-overflow` (`stackoverflow`)
- **Creative, Media & Support:** `500px`, `bandcamp`, `behance`, `bilibili`, `douban`, `dribbble`, `flickr`, `goodreads`, `kofi` (`ko-fi`), `letterboxd`, `medium`, `patreon`, `pinterest`, `soundcloud`, `spotify`, `steam`, `substack`, `twitch`, `unsplash`, `vimeo`, `youtube` (`yt`)
- **General & Web:** `globe` (`web`, `website`), `home`, `linkedin`, `mail` (`email`), `rss`

---

## Shortcodes

| Shortcode | Purpose |
| :--- | :--- |
| `{{< entry id="..." title="..." meta="..." links="..." label="details" >}}...{{< /entry >}}` | Number-free universal publication / work / programme card with deep-linkable `#id` and inline expandable `<details>` panel |
| `{{< credit name="..." meta="..." link="..." image="..." github="..." pill=true align="right" >}}` | Botanical leaf-medallion contributor card (auto-arranges into a 4-col portrait grid when multiple cards appear together; auto-links `github` unless `link="none"`) or leafy inline pill (`pill=true`); avatar + name link to `link` while `meta` remains 1-click selectable outside `<a>` |
| `{{< gallery cols="2" >}}...{{< /gallery >}}` | Responsive 2- or 3-column grid for photography, prints, or figures |
| `{{< collapsible id="..." title="..." label="Expand" >}}...{{< /collapsible >}}` | Named expandable `<details>` section |
| `{{< spoiler "Heading" >}}...{{< /spoiler >}}` | Card-styled native `<details>` spoiler |
| `{{< figure src="..." caption="..." width="..." >}}` | WebP-optimized figure with proportional dimensions |
| `{{< pdf "file.pdf" "Document Title" >}}` | Embedded responsive `<object>` PDF viewer in a unified leafy frame (flush clickable titlebar + minimal download icon), collapsing to a compact pill with build-time file size on phones/touch devices |
| `{{< email user="..." domain="..." >}}` | Base64-obfuscated mailto link with width reservation + `<noscript>` fallback |
| `{{< person "id" "name\|url\|email\|obfus-email\|web" >}}` | Reads contact metadata from `data/people.yml` |
| `{{< back "path#anchor" "label" >}}` | Clean contextual return link |
---


## Running the Example Site

From the cloned `hugo-theme-tkwa` repository root:

```sh
hugo server -s exampleSite --themesDir ../.. --theme hugo-theme-tkwa
```

Or build strictly with warning checks:

```sh
hugo -s exampleSite --themesDir ../.. --theme hugo-theme-tkwa --panicOnWarning --printPathWarnings
```

## License & Attribution

Released under the [MIT License](LICENSE). Inspired by [Tokiwa](https://github.com/heyeshuang/hugo-theme-tokiwa) by He Yeshuang. Selected monochrome line icons in `layouts/_partials/svg/` are adapted from [Remix Icon](https://remixicon.com/) (Apache License 2.0).
