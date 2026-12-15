// Info: Upstream mount for the SideNavMenu probe (Plan 0162 U6): a menu of
// links (`ui-shell/side-nav/_side-nav.scss:206-334`): closed, open (its
// links 32 tall from 32 in, 72 after an icon, `:314-324`), closed holding
// the current link (the selected fill, the 3 bar, the primary icon,
// `:275-298`), with an icon, and `large` (48, `:259-261`).

import { BODY_WIDTH, sideNav } from './side-nav-shell.js';

const ITEMS = [{ label: 'Compute', href: '#compute' }, { label: 'Storage', href: '#storage', isActive: true }];
const PLAIN = [{ label: 'Compute', href: '#compute' }, { label: 'Storage', href: '#storage' }];

export default Object.freeze({
  bodyWidth: BODY_WIDTH,
  bodyHeight: 200,
  stage: true,
  states: Object.freeze({
    'default': { items: [{ title: 'Resources', items: PLAIN }] },
    'open': { items: [{ title: 'Resources', defaultExpanded: true, items: PLAIN }] },
    'active': { items: [{ title: 'Resources', icon: 'cube', items: ITEMS }] },
    'openIcon': { items: [{ title: 'Resources', icon: 'cube', defaultExpanded: true, items: ITEMS }] },
    'large': { items: [{ title: 'Resources', large: true, items: PLAIN }] }
  }),
  target: 'button.cds--side-nav__submenu',
  interactions: Object.freeze(['hover', 'focus', 'pressed']),
  parts: Object.freeze({
    button: Object.freeze({ selector: 'button.cds--side-nav__submenu' }),
    title: Object.freeze({ selector: '.cds--side-nav__submenu-title' }),
    chevron: Object.freeze({ selector: '.cds--side-nav__submenu-chevron > svg' }),
    indicator: Object.freeze({ selector: '.cds--side-nav__item--active .cds--side-nav__submenu', pseudo: '::before', optional: true }),
    icon: Object.freeze({ selector: '.cds--side-nav__submenu > .cds--side-nav__icon:not(.cds--side-nav__submenu-chevron) > svg', optional: true }),
    menu: Object.freeze({ selector: 'ul.cds--side-nav__menu' }),
    items: Object.freeze({ selector: '.cds--side-nav__menu a.cds--side-nav__link', all: true, optional: true }),
    itemLabels: Object.freeze({ selector: '.cds--side-nav__menu .cds--side-nav__link-text', all: true, optional: true })
  }),
  mount: function (React, upstream, props) {
    return sideNav(React, upstream, props);
  },
  cells: Object.freeze([
    { part: 'button', prop: 'height', cell: 'control.side_nav_link_height' },
    { part: 'button', prop: 'paddingLeft', cell: 'control.side_nav_link_padding_inline' },
    { part: 'button', prop: 'color', cell: 'color.side_nav_link_label' },
    { part: 'title', prop: 'type', cell: 'type.side_nav_menu_title' },
    { part: 'chevron', prop: 'width', cell: 'control.side_nav_icon_size' },
    { part: 'chevron', prop: 'fill', cell: 'color.side_nav_icon' },
    { part: 'chevron', prop: 'transform', cell: 'control.side_nav_icon_size', state: 'open', read: true },
    { part: 'button', prop: 'backgroundColor', cell: 'color.side_nav_link_container_hover', interaction: 'hover' },
    { part: 'button', prop: 'color', cell: 'color.side_nav_link_label_hover', interaction: 'hover' },
    { part: 'button', prop: 'outlineColor', cell: 'color.focus', interaction: 'focus' },
    { part: 'button', prop: 'outlineWidth', cell: 'border.width_02', interaction: 'focus' },
    { part: 'button', prop: 'backgroundColor', cell: 'color.side_nav_link_container_selected', state: 'active' },
    { part: 'title', prop: 'color', cell: 'color.side_nav_link_label_selected', state: 'active' },
    { part: 'indicator', prop: 'backgroundColor', cell: 'color.side_nav_link_indicator', state: 'active' },
    { part: 'indicator', prop: 'width', cell: 'control.side_nav_indicator_width', state: 'active' },
    { part: 'icon', prop: 'fill', cell: 'color.side_nav_icon_selected', state: 'active' },
    { part: 'button', prop: 'backgroundColor', cell: 'color.side_nav_menu_container_selected_hover', state: 'active', interaction: 'hover' },
    { part: 'icon', prop: 'fill', cell: 'color.side_nav_icon', state: 'openIcon' },
    { part: 'items', index: 0, prop: 'height', cell: 'control.side_nav_link_height', state: 'open' },
    { part: 'items', index: 0, prop: 'paddingLeft', cell: 'control.side_nav_menu_link_padding_start', state: 'open' },
    { part: 'itemLabels', index: 0, prop: 'type', cell: 'type.side_nav_menu_link', state: 'open' },
    { part: 'items', index: 0, prop: 'paddingLeft', cell: 'control.side_nav_menu_link_padding_start_icon', state: 'openIcon' },
    { part: 'menu', prop: 'height', cell: 'control.side_nav_link_height', read: true },
    { part: 'button', prop: 'height', cell: 'control.side_nav_link_height_large', state: 'large' }
  ])
});
