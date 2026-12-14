// Info: Upstream mount for the SideNavItems probe (Plan 0162 U6): the
// navigation's list, `padding-block-start` 16 and growing to the
// navigation's height (`ui-shell/side-nav/_side-nav.scss:130-144`), with
// links and without.

import { BODY_WIDTH, LINKS, sideNav } from './side-nav-shell.js';

export default Object.freeze({
  bodyWidth: BODY_WIDTH,
  bodyHeight: 200,
  stage: true,
  states: Object.freeze({
    'default': { items: LINKS, $interactions: [] }
  }),
  target: '.cds--side-nav__items',
  interactions: Object.freeze([]),
  parts: Object.freeze({
    list: Object.freeze({ selector: '.cds--side-nav__items' }),
    links: Object.freeze({ selector: 'a.cds--side-nav__link', all: true })
  }),
  mount: function (React, upstream, props) {
    return sideNav(React, upstream, props);
  },
  cells: Object.freeze([
    { part: 'list', prop: 'paddingTop', cell: 'control.side_nav_items_padding_top' },
    { part: 'list', prop: 'height', cell: 'control.side_nav_items_padding_top', read: true }
  ])
});
