/**
 * PostCSS config — hugolify-theme-bootstrap
 *
 * Loaded straight from the module, no copy in the project: Hugo mounts this file
 * in assets/_jsconfig, and the module points the theme at it (hugo.yaml):
 *   params:
 *     css:
 *       postcss: "postcss.config.cjs"
 *
 * Install the dependencies:
 *   hugo mod get && hugo mod npm pack && yarn install
 *
 * Requires Hugo stats for PurgeCSS (hugo.yaml):
 *   build:
 *     writeStats: true
 *
 * Why CommonJS (.cjs), not ESM: Node runs this file from the Hugo module cache,
 * which has no node_modules, so the plugins must come from the project's
 * node_modules, which Hugo passes as NODE_PATH. require() has always read
 * NODE_PATH, on any Hugo version; ESM import ignores it, and Hugo only works
 * around that since 0.164. The .cjs extension also keeps a leftover
 * postcss.config.js at a project root from shadowing this file.
 *
 * Since Hugo 0.161, Node runs with --permission: use Node >= 24.5 or >= 22.20,
 * older releases crash (or hang Hugo) while resolving this file.
 *
 * To override, add a postcss.config.cjs at the project root: Hugo mounts it in
 * assets/_jsconfig too, and the project's assets come first.
 *
 * To keep more selectors from PurgeCSS, no need to override: add them in
 * assets/_jsconfig/purgecss.safelist.cjs in the project, which Hugo exposes as
 * HUGO_FILE_PURGECSS_SAFELIST_CJS. They are added to the safelist below. The
 * file exports an array (standard selectors) or an object with the lists of
 * the PurgeCSS safelist option (standard, deep, greedy, keyframes, variables):
 *   module.exports = ['word', /^char/];
 *   module.exports = { standard: ['word'], deep: [/^lightbox/] };
 *
 * autoprefixer takes its browser floors from the module itself
 * (assets/_jsconfig/browserslist, exposed by Hugo as HUGO_FILE_BROWSERSLIST):
 * a project .browserslistrc is ignored and can be deleted. PostCSS runs from
 * the project root, so ./hugo_stats.json is the project's file.
 *
 * browserslist also looks for a browserslist-stats.json in every folder above
 * the CSS, up to /. Node, run by Hugo with --permission, may not read outside
 * the project: browserslist before 4.25.2 crashes on that ERR_ACCESS_DENIED.
 * BROWSERSLIST_ROOT_PATH stops the search at the project root.
 */

/* eslint-disable no-undef */
if (process.env.HUGO_FILE_BROWSERSLIST) {
  process.env.BROWSERSLIST_CONFIG ??= process.env.HUGO_FILE_BROWSERSLIST;
}
process.env.BROWSERSLIST_ROOT_PATH ??= process.cwd();

const safelist = {
  standard: [
    'show',
    'showing',
    'hide',
    'fade',
    // Elements the scripts add after load, never in hugo_stats.json: the
    // YouTube player of the IFrame API (js/features/youtube.js), styled in
    // components/_hero.sass
    'iframe',
    /-backdrop$/,
    /^is-/,
    /^splide_/
  ],
  // A selector is kept whole when one of its parts matches: the panels the
  // CookieConsent script writes in #cc-main after load, only compiled with
  // CookieConsent on (vendors/_cookieconsent.scss), the lightbox
  deep: [
    /^cc-main$/,
    /^tobii/
  ]
};

// The project's own safelist, added to the module's (see the header)
if (process.env.HUGO_FILE_PURGECSS_SAFELIST_CJS) {
  const project = require(process.env.HUGO_FILE_PURGECSS_SAFELIST_CJS);
  const lists = Array.isArray(project) ? { standard: project } : project;
  for (const [name, list] of Object.entries(lists)) {
    safelist[name] = [...(safelist[name] || []), ...list];
  }
}

module.exports = {
  plugins: [
    require('autoprefixer')(),
    require('@fullhuman/postcss-purgecss')({
      mode: 'all',
      content: ['./hugo_stats.json'],
      // hugo_stats.json records no attribute: data-anim is written by
      // hugolify-theme (func/SetAnim.html), data-anim-show by the animation
      // script once the element is in view (base/_animation.sass)
      dynamicAttributes: [
        'aria-current',
        'aria-hidden',
        'aria-expanded',
        'data-anim',
        'data-anim-show',
        'href',
        'role',
        'type'
      ],
      safelist,
      defaultExtractor: (content) => {
        // hugo_stats.json holds null tags/classes/ids until Hugo finishes
        // collecting stats (first build, or after a crashed build), so guard
        // against null to avoid "Cannot read properties of null (reading 'concat')".
        const els = JSON.parse(content).htmlElements;
        return [
          ...(els.tags || []),
          ...(els.classes || []),
          ...(els.ids || [])
        ];
      }
    })
  ]
};
