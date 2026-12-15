// Info: Upstream mount for the HeaderSideNavItems probe (Plan 0162 U5, U6):
// the header's links again, as a list for the side navigation, mounted in
// the expanded side navigation it is drawn in. It is drawn below lg only
// (`side-nav/_side-nav.scss:466-486`): `--viewport 375`. The list keeps 32
// below it, and with `hasDivider` a rule 16 under it, 16 in from each
// side. Inside the side navigation its links are 32 tall at least, 16 in,
// in the navigation's link type and fills (`:339-358,489-497`), the
// current link's bar 3 wide (`:531-539`).

import { BODY_WIDTH, LINKS, sideNav } from './side-nav-shell.js';

const HEADER_LINKS = LINKS.map(function (link) {
  return { label: link.label, href: link.href, isActive: link.isActive === true };
});

export default Object.freeze({
  bodyWidth: BODY_WIDTH,
  bodyHeight: 240,
  stage: true,
  states: Object.freeze({
    'default': { items: HEADER_LINKS },
    'divider': { items: HEADER_LINKS, hasDivider: true }
  }),
  target: '.cds--side-nav__header-navigation a.cds--header__menu-item',
  interactions: Object.freeze(['hover', 'focus', 'pressed']),
  parts: Object.freeze({
    list: Object.freeze({ selector: '.cds--side-nav__header-navigation' }),
    divider: Object.freeze({ selector: '.cds--side-nav__header-divider', pseudo: '::after', optional: true }),
    items: Object.freeze({ selector: 'a.cds--header__menu-item', all: true }),
    labels: Object.freeze({ selector: 'a.cds--header__menu-item > span', all: true }),
    current: Object.freeze({ selector: '.cds--header__menu-item--current', pseudo: '::after', optional: true })
  }),
  mount: function (React, upstream, props) {
    return sideNav(React, upstream, {
      expanded: true,
      children: React.createElement(upstream.HeaderSideNavItems, { hasDivider: props.hasDivider === true },
        props.items.map(function (item, index) {
          return React.createElement(upstream.HeaderMenuItem, { href: item.href, isActive: item.isActive === true, key: index }, item.label);
        }))
    });
  },
  cells: Object.freeze([
    { part: 'list', prop: 'marginBottom', cell: 'control.header_side_nav_items_space' },
    { part: 'divider', prop: 'backgroundColor', cell: 'color.header_border', state: 'divider' },
    { part: 'divider', prop: 'cssHeight', cell: 'border.width_01', state: 'divider' },
    { part: 'divider', prop: 'cssLeft', cell: 'control.header_side_nav_divider_inset', state: 'divider', read: true },
    { part: 'items', index: 0, prop: 'height', cell: 'control.header_side_nav_item_min_height' },
    { part: 'items', index: 0, prop: 'minHeight', cell: 'control.header_side_nav_item_min_height' },
    { part: 'items', index: 0, prop: 'paddingLeft', cell: 'control.side_nav_link_padding_inline' },
    { part: 'items', index: 0, prop: 'type', cell: 'type.side_nav_menu_title' },
    { part: 'items', index: 0, prop: 'color', cell: 'color.side_nav_link_label' },
    { part: 'labels', index: 0, prop: 'type', cell: 'type.side_nav_menu_title' },
    { part: 'items', index: 0, prop: 'backgroundColor', cell: 'color.side_nav_link_container_hover', interaction: 'hover' },
    { part: 'items', index: 0, prop: 'color', cell: 'color.side_nav_link_label_hover', interaction: 'hover' },
    { part: 'items', index: 1, prop: 'color', cell: 'color.side_nav_link_label_selected' },
    { part: 'items', index: 1, prop: 'backgroundColor', cell: 'color.side_nav_link_container_selected' },
    { part: 'current', prop: 'width', cell: 'control.side_nav_indicator_width' },
    { part: 'current', prop: 'backgroundColor', cell: 'color.side_nav_link_indicator' }
  ])
});
