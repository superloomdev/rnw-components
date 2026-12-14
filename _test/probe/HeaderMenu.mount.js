// Info: Upstream mount for the HeaderMenu probe (Plan 0162 U5): a menu in
// the navigation, collapsed, open (its title on the layer fill, the arrow
// turned, the 200 wide list under it with its shadow, 48 rows,
// `_header.scss:341-428`), open with a current item (the selected fill and
// the vertical indicator, `:315-334,405-416`) and collapsed with a current
// item (the title draws current). `prepare` opens the menu again after the
// probe's own leave steps.

import { BODY_WIDTH, MENU, shell } from './header-shell.js';

const CURRENT = { label: 'Products', items: [MENU.items[0], { label: 'Storage', href: '#storage', isActive: true }, MENU.items[2]] };
const OPEN_TARGET = '.cds--header__menu a.cds--header__menu-item';

export default Object.freeze({
  bodyWidth: BODY_WIDTH,
  bodyHeight: 240,
  stage: true,
  states: Object.freeze({
    'default': { navigation: { label: 'Acme Platform', items: [MENU] } },
    'current': { navigation: { label: 'Acme Platform', items: [CURRENT] }, $interactions: [] },
    'open': { navigation: { label: 'Acme Platform', items: [MENU] }, opened: true, $target: OPEN_TARGET, $interactions: ['hover', 'pressed'] },
    'openCurrent': { navigation: { label: 'Acme Platform', items: [CURRENT] }, opened: true, $target: '.cds--header__menu .cds--header__menu-item--current', $interactions: ['hover'] }
  }),
  target: 'a.cds--header__menu-title',
  interactions: Object.freeze(['hover', 'focus', 'pressed']),
  parts: Object.freeze({
    title: Object.freeze({ selector: 'a.cds--header__menu-title' }),
    arrow: Object.freeze({ selector: '.cds--header__menu-arrow' }),
    titleIndicator: Object.freeze({ selector: 'a.cds--header__menu-title.cds--header__menu-item--current', pseudo: '::after', optional: true }),
    menu: Object.freeze({ selector: '.cds--header__menu', optional: true }),
    menuItems: Object.freeze({ selector: '.cds--header__menu a.cds--header__menu-item', all: true, optional: true }),
    menuCurrent: Object.freeze({ selector: '.cds--header__menu .cds--header__menu-item--current', optional: true }),
    menuIndicator: Object.freeze({ selector: '.cds--header__menu .cds--header__menu-item--current', pseudo: '::after', optional: true })
  }),
  prepare: function (body, props) {
    if (props.opened === true) {
      const title = body.querySelector('a.cds--header__menu-title');
      if (title !== null && title.getAttribute('aria-expanded') !== 'true') {
        title.click();
      }
    }
  },
  mount: function (React, upstream, props) {
    return shell(React, upstream, props);
  },
  cells: Object.freeze([
    { part: 'arrow', prop: 'fill', cell: 'color.header_menu_arrow' },
    { part: 'arrow', prop: 'width', cell: 'size.icon_01' },
    { part: 'arrow', prop: 'marginLeft', cell: 'control.header_menu_arrow_gap' },
    { part: 'title', prop: 'color', cell: 'color.header_menu_item_label' },
    { part: 'title', prop: 'color', cell: 'color.header_menu_item_label_selected', state: 'current' },
    { part: 'titleIndicator', prop: 'backgroundColor', cell: 'color.header_menu_item_indicator', state: 'current' },
    { part: 'title', prop: 'backgroundColor', cell: 'color.header_menu_container', state: 'open' },
    { part: 'title', prop: 'color', cell: 'color.header_menu_item_label', state: 'open' },
    { part: 'arrow', prop: 'transform', cell: 'control.header_menu_arrow_rotation', state: 'open', read: true },
    { part: 'menu', prop: 'backgroundColor', cell: 'color.header_menu_container', state: 'open' },
    { part: 'menu', prop: 'width', cell: 'control.header_menu_width', state: 'open' },
    { part: 'menu', prop: 'boxShadow', cell: 'shadow.header_menu', state: 'open' },
    { part: 'menuItems', index: 0, prop: 'height', cell: 'control.header_menu_item_height', state: 'open' },
    { part: 'menuItems', index: 0, prop: 'backgroundColor', cell: 'color.header_menu_container', state: 'open' },
    { part: 'menuItems', index: 0, prop: 'color', cell: 'color.header_menu_item_label', state: 'open' },
    { part: 'menuItems', index: 0, prop: 'backgroundColor', cell: 'color.header_submenu_item_container_hover', state: 'open', interaction: 'hover' },
    { part: 'menuItems', index: 0, prop: 'color', cell: 'color.header_menu_item_label_hover', state: 'open', interaction: 'hover' },
    { part: 'menuItems', index: 0, prop: 'backgroundColor', cell: 'color.header_submenu_item_container_active', state: 'open', interaction: 'pressed' },
    { part: 'menuCurrent', prop: 'backgroundColor', cell: 'color.header_submenu_item_container_selected', state: 'openCurrent' },
    { part: 'menuCurrent', prop: 'backgroundColor', cell: 'color.header_submenu_item_container_selected_hover', state: 'openCurrent', interaction: 'hover' },
    { part: 'menuIndicator', prop: 'cssWidth', cell: 'control.header_menu_item_indicator_width', state: 'openCurrent' },
    { part: 'menuIndicator', prop: 'backgroundColor', cell: 'color.header_menu_item_indicator', state: 'openCurrent' }
  ])
});
