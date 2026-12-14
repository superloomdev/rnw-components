// Info: Upstream mount for the SideNavDivider probe (Plan 0162 U6): a 1
// rule in the subtle border color, 8 above and below, 16 in from each side
// (`ui-shell/side-nav/_side-nav.scss:192-201`), between two links.

import { BODY_WIDTH, LINKS, sideNav } from './side-nav-shell.js';

export default Object.freeze({
  bodyWidth: BODY_WIDTH,
  bodyHeight: 200,
  stage: true,
  states: Object.freeze({
    'default': { items: [LINKS[0], { divider: true }, LINKS[2]], $interactions: [] }
  }),
  target: '.cds--side-nav__divider',
  interactions: Object.freeze([]),
  parts: Object.freeze({
    divider: Object.freeze({ selector: '.cds--side-nav__divider' }),
    links: Object.freeze({ selector: 'a.cds--side-nav__link', all: true })
  }),
  mount: function (React, upstream, props) {
    return sideNav(React, upstream, props);
  },
  cells: Object.freeze([
    { part: 'divider', prop: 'backgroundColor', cell: 'color.side_nav_divider' },
    { part: 'divider', prop: 'height', cell: 'border.width_01' },
    { part: 'divider', prop: 'marginTop', cell: 'control.side_nav_divider_margin_block' },
    { part: 'divider', prop: 'marginLeft', cell: 'control.side_nav_divider_inset' }
  ])
});
