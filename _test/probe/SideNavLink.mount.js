// Info: Upstream mount for the SideNavLink probe (Plan 0162 U6): one link
// of the navigation (`ui-shell/side-nav/_side-nav.scss:339-402`): at rest,
// current (the selected fill and the 3 bar at its start), with an icon
// (16 glyph, 24 after it, `:407-424`), `large` (48 tall, `:360-362`) and
// inside a large item (the same descendant rule).

import { BODY_WIDTH, sideNav } from './side-nav-shell.js';

export default Object.freeze({
  bodyWidth: BODY_WIDTH,
  bodyHeight: 200,
  stage: true,
  states: Object.freeze({
    'default': { items: [{ label: 'Dashboard', href: '#dashboard' }] },
    'current': { items: [{ label: 'Dashboard', href: '#dashboard', isActive: true }] },
    'icon': { items: [{ label: 'Dashboard', href: '#dashboard', icon: 'home' }] },
    'iconCurrent': { items: [{ label: 'Dashboard', href: '#dashboard', icon: 'home', isActive: true }] },
    'large': { items: [{ label: 'Dashboard', href: '#dashboard', large: true }] },
    'inLargeItem': { items: [{ label: 'Dashboard', href: '#dashboard', inLargeItem: true }] }
  }),
  target: 'a.cds--side-nav__link',
  interactions: Object.freeze(['hover', 'focus', 'pressed']),
  parts: Object.freeze({
    link: Object.freeze({ selector: 'a.cds--side-nav__link' }),
    label: Object.freeze({ selector: '.cds--side-nav__link-text' }),
    indicator: Object.freeze({ selector: 'a.cds--side-nav__link--current', pseudo: '::before', optional: true }),
    iconBox: Object.freeze({ selector: 'a.cds--side-nav__link .cds--side-nav__icon', optional: true }),
    icon: Object.freeze({ selector: 'a.cds--side-nav__link .cds--side-nav__icon > svg', optional: true })
  }),
  mount: function (React, upstream, props) {
    return sideNav(React, upstream, props);
  },
  cells: Object.freeze([
    { part: 'link', prop: 'paddingLeft', cell: 'control.side_nav_link_padding_inline' },
    { part: 'link', prop: 'height', cell: 'control.side_nav_link_height' },
    { part: 'link', prop: 'minHeight', cell: 'control.side_nav_link_height', read: true },
    { part: 'link', prop: 'backgroundColor', cell: 'color.side_nav_container', read: true },
    { part: 'label', prop: 'type', cell: 'type.side_nav_link' },
    { part: 'label', prop: 'color', cell: 'color.side_nav_link_label' },
    { part: 'link', prop: 'backgroundColor', cell: 'color.side_nav_link_container_hover', interaction: 'hover' },
    { part: 'label', prop: 'color', cell: 'color.side_nav_link_label_hover', interaction: 'hover' },
    { part: 'link', prop: 'backgroundColor', cell: 'color.side_nav_link_container_hover', interaction: 'pressed', read: true },
    { part: 'link', prop: 'outlineColor', cell: 'color.focus', interaction: 'focus' },
    { part: 'link', prop: 'outlineWidth', cell: 'border.width_02', interaction: 'focus' },
    { part: 'link', prop: 'outlineOffset', cell: 'border.width_02', interaction: 'focus', read: true },
    { part: 'link', prop: 'backgroundColor', cell: 'color.side_nav_link_container_selected', state: 'current' },
    { part: 'label', prop: 'color', cell: 'color.side_nav_link_label_selected', state: 'current' },
    { part: 'indicator', prop: 'backgroundColor', cell: 'color.side_nav_link_indicator', state: 'current' },
    { part: 'indicator', prop: 'width', cell: 'control.side_nav_indicator_width', state: 'current' },
    { part: 'link', prop: 'backgroundColor', cell: 'color.side_nav_link_container_hover', state: 'current', interaction: 'hover', read: true },
    { part: 'icon', prop: 'width', cell: 'control.side_nav_icon_size', state: 'icon' },
    { part: 'icon', prop: 'fill', cell: 'color.side_nav_icon', state: 'icon' },
    { part: 'iconBox', prop: 'marginRight', cell: 'control.side_nav_icon_gap', state: 'icon' },
    { part: 'icon', prop: 'fill', cell: 'color.side_nav_icon', state: 'iconCurrent', read: true },
    { part: 'link', prop: 'height', cell: 'control.side_nav_link_height_large', state: 'large' },
    { part: 'link', prop: 'height', cell: 'control.side_nav_link_height_large', state: 'inLargeItem' }
  ])
});
