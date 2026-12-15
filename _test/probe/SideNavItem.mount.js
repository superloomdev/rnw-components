// Info: Upstream mount for the SideNavItem probe (Plan 0162 U6): one `li`
// of the navigation holding text, `overflow: hidden`
// (`ui-shell/side-nav/_side-nav.scss:146-155`); the text keeps the
// navigation's inherited color and the page's type. `large` acts only on a
// link inside the item (`:360-362`): SideNavLink's `inLargeItem` state.

import { BODY_WIDTH, sideNav } from './side-nav-shell.js';

export default Object.freeze({
  bodyWidth: BODY_WIDTH,
  bodyHeight: 200,
  stage: true,
  states: Object.freeze({
    'default': { text: 'Status: online', $interactions: [] }
  }),
  target: 'li.cds--side-nav__item',
  interactions: Object.freeze([]),
  parts: Object.freeze({
    item: Object.freeze({ selector: 'li.cds--side-nav__item' })
  }),
  mount: function (React, upstream, props) {
    return sideNav(React, upstream, {
      children: React.createElement(upstream.SideNavItems, null, React.createElement(upstream.SideNavItem, null, props.text))
    });
  },
  cells: Object.freeze([
    { part: 'item', prop: 'type', cell: 'type.body_compact_01' },
    { part: 'item', prop: 'color', cell: 'color.side_nav_link_label' }
  ])
});
