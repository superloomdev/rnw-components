// Info: Upstream mount for the SideNav probe (Plan 0162 U6). The window
// and the props decide the drawn width (`ui-shell/side-nav/_side-nav.scss`):
// from lg a persistent navigation is 256 (`:48-50`), below lg 0 (`:52-54`)
// until expanded (`:73-75`), when its overlay covers the window
// (`:90-101`); a rail is 48 (`:65-67`), expanded 256; a navigation that is
// not persistent is 0 at every width (`:69-71`); a fixed one has no
// overlay and is moved out by its own width while collapsed (`:114-117`).
// `--viewport 375` draws the narrow side.

import { BODY_WIDTH, NAVIGATION, sideNav } from './side-nav-shell.js';

const STATIC = { items: NAVIGATION, $interactions: [] };

export default Object.freeze({
  bodyWidth: BODY_WIDTH,
  bodyHeight: 320,
  stage: true,
  states: Object.freeze({
    'default': Object.assign({}, STATIC),
    'expanded': Object.assign({}, STATIC, { expanded: true }),
    'rail': Object.assign({}, STATIC, { isRail: true }),
    'railExpanded': Object.assign({}, STATIC, { isRail: true, expanded: true }),
    'hidden': Object.assign({}, STATIC, { isPersistent: false }),
    'fixed': Object.assign({}, STATIC, { isFixedNav: true }),
    'fixedExpanded': Object.assign({}, STATIC, { isFixedNav: true, expanded: true })
  }),
  target: 'nav.cds--side-nav',
  interactions: Object.freeze([]),
  parts: Object.freeze({
    nav: Object.freeze({ selector: 'nav.cds--side-nav' }),
    overlay: Object.freeze({ selector: '.cds--side-nav__overlay' }),
    items: Object.freeze({ selector: '.cds--side-nav__items' }),
    links: Object.freeze({ selector: 'a.cds--side-nav__link', all: true }),
    menus: Object.freeze({ selector: 'button.cds--side-nav__submenu', all: true }),
    divider: Object.freeze({ selector: '.cds--side-nav__divider' })
  }),
  mount: function (React, upstream, props) {
    return sideNav(React, upstream, props);
  },
  cells: Object.freeze([
    { part: 'nav', prop: 'backgroundColor', cell: 'color.side_nav_container' },
    { part: 'nav', prop: 'color', cell: 'color.side_nav_link_label' },
    { part: 'nav', prop: 'width', cell: 'control.side_nav_width' },
    { part: 'nav', prop: 'width', cell: 'control.side_nav_rail_width', state: 'rail' },
    { part: 'nav', prop: 'width', cell: 'control.side_nav_width', state: 'railExpanded', read: true },
    { part: 'nav', prop: 'width', cell: 'control.side_nav_width', state: 'hidden', read: true },
    { part: 'nav', prop: 'transform', cell: 'control.side_nav_width', state: 'fixed', read: true },
    { part: 'nav', prop: 'zIndex', cell: 'stacking.header', read: true },
    { part: 'overlay', prop: 'backgroundColor', cell: 'color.side_nav_overlay', state: 'expanded' },
    { part: 'overlay', prop: 'y', cell: 'control.header_height', state: 'expanded', read: true },
    { part: 'overlay', prop: 'zIndex', cell: 'stacking.overlay', state: 'expanded', read: true },
    { part: 'items', prop: 'paddingTop', cell: 'control.side_nav_items_padding_top' },
    { part: 'links', index: 0, prop: 'height', cell: 'control.side_nav_link_height' },
    { part: 'divider', prop: 'backgroundColor', cell: 'color.side_nav_divider' }
  ])
});
