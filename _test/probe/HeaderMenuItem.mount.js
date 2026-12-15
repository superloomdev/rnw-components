// Info: Upstream mount for the HeaderMenuItem probe (Plan 0162 U5): one link
// in the navigation's menu bar, at rest and current (`aria-current`, the
// 3 px indicator under it, `_header.scss:239-339`). The navigation is drawn
// from lg only, so this probe runs at 1280.

import { BODY_WIDTH, shell } from './header-shell.js';

export default Object.freeze({
  bodyWidth: BODY_WIDTH,
  bodyHeight: 120,
  stage: true,
  states: Object.freeze({
    'default': { navigation: { label: 'Acme Platform', items: [{ label: 'Catalog', href: '#catalog' }] } },
    'current': { navigation: { label: 'Acme Platform', items: [{ label: 'Catalog', href: '#catalog', isActive: true }] } }
  }),
  target: 'a.cds--header__menu-item',
  interactions: Object.freeze(['hover', 'focus', 'pressed']),
  parts: Object.freeze({
    item: Object.freeze({ selector: 'a.cds--header__menu-item' }),
    label: Object.freeze({ selector: 'a.cds--header__menu-item > span' }),
    indicator: Object.freeze({ selector: '.cds--header__menu-item--current', pseudo: '::after', optional: true })
  }),
  mount: function (React, upstream, props) {
    return shell(React, upstream, props);
  },
  cells: Object.freeze([
    { part: 'item', prop: 'type', cell: 'type.header_menu_item' },
    { part: 'item', prop: 'color', cell: 'color.header_menu_item_label' },
    { part: 'item', prop: 'backgroundColor', cell: 'color.header_menu_item_container' },
    { part: 'item', prop: 'paddingLeft', cell: 'control.header_menu_item_padding_inline' },
    { part: 'item', prop: 'height', cell: 'control.header_height' },
    { part: 'item', prop: 'backgroundColor', cell: 'color.header_menu_item_container_hover', interaction: 'hover' },
    { part: 'item', prop: 'color', cell: 'color.header_menu_item_label_hover', interaction: 'hover' },
    { part: 'item', prop: 'backgroundColor', cell: 'color.header_menu_item_container_active', interaction: 'pressed' },
    { part: 'item', prop: 'color', cell: 'color.header_menu_item_label_active', interaction: 'pressed' },
    { part: 'item', prop: 'borderTopColor', cell: 'color.focus', interaction: 'focus' },
    { part: 'item', prop: 'borderTopWidth', cell: 'control.header_menu_item_focus_width', interaction: 'focus' },
    { part: 'item', prop: 'color', cell: 'color.header_menu_item_label_selected', state: 'current' },
    { part: 'indicator', prop: 'backgroundColor', cell: 'color.header_menu_item_indicator', state: 'current' },
    { part: 'indicator', prop: 'cssHeight', cell: 'control.header_menu_item_indicator_width', state: 'current' }
  ])
});
