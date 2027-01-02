# Hugolify theme Bootstrap

<img width="1280" height="640" alt="share-hugolify-theme-bootstrap" src="https://github.com/user-attachments/assets/5d811814-6578-4789-9141-e79be2cd4c00" />

## Overview

Bootstrap 5 styling layer for [hugolify-theme](https://github.com/hugolify/hugolify-theme).

This module provides the CSS (Bootstrap 5 + SASS) and JavaScript (Bootstrap 5 + Vanilla JS) for hugolify-theme.

## Requirements

- [Hugo](https://gohugo.io/installation/) >= 0.141.0 and [Dart Sass](https://gohugo.io/functions/css/sass/#dart-sass), installed on the machine and on the host (Netlify, Cloudflare Pages and GitHub Pages don't provide it). LibSass, from the extended edition of Hugo, no longer compiles this module since v1.42.0, and Hugo dropped it in v0.170.0
- [hugolify-theme](https://github.com/hugolify/hugolify-theme) >= 2.0.0
- [hugolify-theme-icons](https://github.com/hugolify/hugolify-theme-icons) for the icons, optional (see [Icons](#icons))

## Install

Edit `config/_default/module.yaml`, importing this module **before** hugolify-theme:

```yaml
imports:
  - path: github.com/hugolify/hugolify-theme-bootstrap
  - path: github.com/hugolify/hugolify-theme/v2
  - path: github.com/hugolify/hugolify-theme-icons # Lucide and Simple Icons
```

The first import wins, so this order is what lets the partials in `layouts/` override the theme's. They drop the native panel invokers (`popovertarget`, `commandfor`) hugolify-theme writes for the browser to open its panels: here `bootstrap/offcanvas.js` and `bootstrap/modal.js` open them, and both would act on the same click. With the theme imported first, those scripts still remove the invokers when the page loads, so the panels keep working with JavaScript, but not without.

## Customization

### CSS

Override variables in `assets/sass/abstracts/_variables-site.sass`:

```sass
$primary: #000000
$blockquote-color: #333333
$global-spacing: 3rem
$grid-columns: 12
```

Add custom mixins in `assets/sass/abstracts/_mixins.sass`.

#### Semantic column classes

Templates use framework-agnostic column classes mapped to Bootstrap via `$grid-columns`:

| Class | Ratio | Bootstrap (12 cols) |
| --- | --- | --- |
| `.col-xsmall` | 1/3 | `col-md-4` |
| `.col-small` | 1/2 | `col-md-6` |
| `.col-medium` | 2/3 | `col-md-8` |
| `.col-large` | 5/6 | `col-md-10` |
| `.offset-center` | centered | `margin-left: auto` & `margin-right: auto` |
| `.offset-end` | align end | `margin-left: auto` |

Changing `$grid-columns: 16` recalculates all column widths automatically.

#### Block and hero themes

The `ui.theme` of a block, or of a hero, takes the names of hugolify-theme-design-system: `accent`, `black`, `dark`, `highlight`, `light`, `neutral` and `white`. Each one is a SASS variable, and the text colour follows with `color-contrast()`:

```sass
$light: #f9f6d9
$accent: #c2410c
```

`$block-themes` and `$hero-themes` hold the lists. The cards of a themed block keep their own ground. `.block-bg`, the `background: true` of v1, still works.

#### PurgeCSS

The module provides the PostCSS config (`postcss.config.cjs`): PurgeCSS keeps the selectors found in `hugo_stats.json`. To keep the classes that the site's own scripts add after load, don't copy that config: list them in `assets/_jsconfig/purgecss.safelist.cjs`, they are added to the module's safelist.

```js
// An array of standard selectors...
module.exports = ['word', /^char/];
// ...or the lists of the PurgeCSS safelist option
module.exports = { standard: ['word'], deep: [/^lightbox/] };
```

#### Animation

With `animation: false`, the default, the animation CSS (`assets/sass/base/_animation.sass`) is left out, as its script. Requires hugolify-theme v2.89.0 or later, which passes the param to Sass: before, the CSS stays in.

#### CookieConsent

With `cookie_banner.enable` and `cookie_banner.cookieconsent.enable`, the CookieConsent panels take the Bootstrap variables of the site, font and link colour of the body included (`assets/sass/vendors/_cookieconsent.scss`). Without them, this CSS is left out. Requires hugolify-theme v2.90.0 or later, which passes the state to Sass.

### JavaScript

Bootstrap components are opt-in via `params.yaml`. Each component is initialized on `js-*` CSS classes — no `data-bs-*` attributes needed in HTML:

```yaml
bootstrap:
  alert: false
  carousel: false # Use Splide JS instead
  collapse: true
  dropdown: true
  modal: true
  offcanvas: true
  popover: false
  scrollspy: false
  tab: false
  toast: false
  tooltip: false

animation: false # Load js and css, add data attributes
carousel: true # Load splidejs
map: true # Load leaflet
parallax:
  enable: false # Load js and add data attributes
  cover: -2 # e.g.: for cover element
  heading: -0.25 # e.g.: for heading element
  percentage: 0.5
vimeo: false # Load API Vimeo
youtube: false # Load API Youtube
```

| Class | Component |
| --- | --- |
| `.js-alert-close` | Alert dismiss |
| `.js-carousel` | Carousel |
| `.js-collapse-toggle` + `data-target` | Collapse |
| `.js-drawer-toggle` + `data-target` | Drawer open |
| `.js-drawer-close` | Drawer close |
| `.js-dropdown-toggle` | Dropdown |
| `.js-modal-toggle` + `data-target` | Modal open |
| `.js-modal-close` | Modal close |
| `.js-popover` | Popover |
| `.js-scrollspy` | Scrollspy |
| `.js-tab` | Tab |
| `.js-toast` | Toast (auto-shown) |
| `.js-tooltip` | Tooltip |

Add custom JS in:

- `assets/js/components/custom.js`
- `assets/js/features/custom.js`
- `assets/js/vendors/custom.js`

## Structure

```
layouts/partials/              # Legacy overrides of hugolify-theme partials
assets/
├── sass/
│   ├── main.sass              # Entry point
│   ├── main-theme.sass        # Shared manifest
│   ├── site.sass              # Site overrides
│   ├── theme.sass             # Theme overrides
│   ├── abstracts/             # Variables, mixins, functions
│   ├── base/                  # Element styles
│   ├── layout/                # Header, footer, col, grid, sidebar
│   ├── components/            # UI components
│   ├── pages/                 # Page-specific styles
│   └── vendors/               # Bootstrap, Splide, Leaflet…
└── js/
    ├── main.js                # Entry point
    ├── bootstrap/             # Bootstrap component inits (js-* → Bootstrap)
    ├── components/            # Menu, TOC, video…
    ├── features/              # Animation, carousel, map…
    ├── blocks/                # Block-specific scripts
    ├── utils/                 # Shared utilities
    └── vendors/               # Additional vendors
```

## Icons

This module imports no icon set, as with hugolify-theme-design-system: the project imports [hugolify-theme-icons](https://github.com/hugolify/hugolify-theme-icons) (see [Install](#install)). It renders the content icons (the `icon` shortcode, the blocks' `icon` fields), the social logos, the video play and pause button and the rating stars, as SVG masks that ship only the icons the site uses. Without it, those icons render nothing and the social links show as text.

Its default set is Lucide. A site whose content was written with Bootstrap Icons names (`geo-alt`, `envelope`) keeps them by adding the Bootstrap set and making it the default:

```yaml
# config/_default/module.yaml
imports:
  - path: github.com/hugolify/hugolify-theme-bootstrap
  - path: github.com/hugolify/hugolify-theme/v2
  - path: github.com/hugolify/hugolify-theme-icons
  - path: github.com/hugolify/hugolify-theme-icons-bootstrap
```

```yaml
# config/_default/params.yaml
icons:
  set: bootstrap
```

### The module's own glyphs

The arrows, chevrons, breadcrumb house, external link mark and other glyphs drawn on pseudo-elements, by this module and by the SASS of the Hugolify modules styled with it (the contact lines of hugolify-theme-persons, the place of hugolify-theme-jobs...), don't depend on that set. They are Bootstrap Icons drawings, painted as masks by `@include icon("<name>")` from the `$icons-map` of `assets/sass/abstracts/_icons.default.scss`. Sized in `em`, they follow the `font-size` of the element.

A site adds or redraws a glyph in `assets/sass/abstracts/_variables-site.sass`, with any SVG:

```sass
$icons-map-site: ("bell": url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'><path d='...'/></svg>"))
```

or removes them all with `$icons-map: ()`.

### Upgrading from 1.36 and earlier

Up to 1.36, this module served the Bootstrap Icons font. A site upgrading:

- imports hugolify-theme-icons, plus hugolify-theme-icons-bootstrap with `icons.set: bootstrap` to keep its icon names, as above;
- removes the `build:icons` script from its `package.json`, and the files it generated: `static/assets/fonts/bootstrap-icons/` (otherwise still published) and `assets/scss/bootstrap-icons/bootstrap-icons.scss` (no longer read);
- checks its own SASS: `@include icon()` only knows the names of `$icons-map` (others draw nothing and print a warning), and `$font-family-icons`, `$bootstrap-icons-map`, the `bi-*` classes and the font variants of `base/icons/` (material-icons, icomoon) are gone.

## Documentation

https://www.hugolify.io/docs/

## Licensing

Hugolify is free for personal or commercial projects (MIT license)
