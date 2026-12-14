// Info: Upstream mount for the SideNavLinkText probe (Plan 0162 U6): the
// link's text, truncated at its end, 14 / 20 with 0.1 tracking in the
// secondary text (`ui-shell/side-nav/_side-nav.scss:364-375`), the primary
// text in a current link (`:388-392`) and weight 400 in a menu (`:314-319`).

import { BODY_WIDTH, sideNav } from './side-nav-shell.js';

export default Object.freeze({
  bodyWidth: BODY_WIDTH,
  bodyHeight: 200,
  stage: true,
  states: Object.freeze({
    'default': { items: [{ label: 'Dashboard', href: '#dashboard' }] },
    'current': { items: [{ label: 'Dashboard', href: '#dashboard', isActive: true }] },
    'long': { items: [{ label: 'Infrastructure monitoring and alert history', href: '#monitoring' }] },
    'inMenu': { items: [{ title: 'Resources', defaultExpanded: true, items: [{ label: 'Compute', href: '#compute' }] }] }
  }),
  target: 'a.cds--side-nav__link',
  interactions: Object.freeze([]),
  parts: Object.freeze({
    text: Object.freeze({ selector: '.cds--side-nav__link-text' })
  }),
  mount: function (React, upstream, props) {
    return sideNav(React, upstream, props);
  },
  cells: Object.freeze([
    { part: 'text', prop: 'type', cell: 'type.side_nav_link' },
    { part: 'text', prop: 'color', cell: 'color.side_nav_link_label' },
    { part: 'text', prop: 'color', cell: 'color.side_nav_link_label_selected', state: 'current' },
    { part: 'text', prop: 'type', cell: 'type.side_nav_menu_link', state: 'inMenu' },
    { part: 'text', prop: 'width', cell: 'control.side_nav_width', state: 'long', read: true }
  ])
});
