// Info: Upstream mount for the SideNavMenuItem probe (Plan 0162 U6): one
// link of an open menu (`ui-shell/side-nav/_side-nav.scss:157-183,314-334`):
// 32 tall from 32 in, weight 400; current with the selected fill, the 3 bar
// and weight 600; a current link keeps its fill under hover (`:163-166`).
// The probe's Escape between reads closes the menu: `prepare` opens it.

import { BODY_WIDTH, sideNav } from './side-nav-shell.js';

export default Object.freeze({
  bodyWidth: BODY_WIDTH,
  bodyHeight: 200,
  stage: true,
  states: Object.freeze({
    'default': { items: [{ title: 'Resources', defaultExpanded: true, items: [{ label: 'Compute', href: '#compute' }] }] },
    'current': { items: [{ title: 'Resources', defaultExpanded: true, items: [{ label: 'Compute', href: '#compute', isActive: true }] }] }
  }),
  target: '.cds--side-nav__menu a.cds--side-nav__link',
  interactions: Object.freeze(['hover', 'focus', 'pressed']),
  parts: Object.freeze({
    link: Object.freeze({ selector: '.cds--side-nav__menu a.cds--side-nav__link' }),
    label: Object.freeze({ selector: '.cds--side-nav__menu .cds--side-nav__link-text' }),
    indicator: Object.freeze({ selector: '.cds--side-nav__menu a.cds--side-nav__link--current', pseudo: '::before', optional: true })
  }),
  prepare: function (body) {
    const button = body.querySelector('button.cds--side-nav__submenu[aria-expanded="false"]');
    if (button !== null) {
      button.click();
    }
  },
  mount: function (React, upstream, props) {
    return sideNav(React, upstream, props);
  },
  cells: Object.freeze([
    { part: 'link', prop: 'height', cell: 'control.side_nav_link_height' },
    { part: 'link', prop: 'paddingLeft', cell: 'control.side_nav_menu_link_padding_start' },
    { part: 'label', prop: 'type', cell: 'type.side_nav_menu_link' },
    { part: 'label', prop: 'color', cell: 'color.side_nav_link_label' },
    { part: 'link', prop: 'backgroundColor', cell: 'color.side_nav_link_container_hover', interaction: 'hover' },
    { part: 'label', prop: 'color', cell: 'color.side_nav_link_label_hover', interaction: 'hover' },
    { part: 'link', prop: 'outlineColor', cell: 'color.focus', interaction: 'focus' },
    { part: 'link', prop: 'backgroundColor', cell: 'color.side_nav_link_container_selected', state: 'current' },
    { part: 'label', prop: 'type', cell: 'type.side_nav_link', state: 'current' },
    { part: 'label', prop: 'color', cell: 'color.side_nav_link_label_selected', state: 'current' },
    { part: 'indicator', prop: 'backgroundColor', cell: 'color.side_nav_link_indicator', state: 'current' },
    { part: 'link', prop: 'backgroundColor', cell: 'color.side_nav_link_container_selected', state: 'current', interaction: 'hover' }
  ])
});
