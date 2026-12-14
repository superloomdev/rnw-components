// Info: Upstream mount for the HeaderMenuButton probe (Plan 0162 U5): the
// collapsible toggle at rest and active (the close glyph, the active fill
// and inline borders, `_header.scss:89-153`), and the one that is not
// collapsible, drawn below lg only (`--viewport 375`).

import { BODY_WIDTH, NAME, shell } from './header-shell.js';

export default Object.freeze({
  bodyWidth: BODY_WIDTH,
  bodyHeight: 120,
  stage: true,
  states: Object.freeze({
    'default': { menuButton: { label: 'Open menu' }, name: NAME },
    'collapsible': { menuButton: { label: 'Open menu', isCollapsible: true }, name: NAME },
    'active': { menuButton: { label: 'Close menu', isCollapsible: true, isActive: true }, name: NAME }
  }),
  target: '.cds--header__menu-toggle',
  interactions: Object.freeze(['hover', 'focus', 'pressed']),
  parts: Object.freeze({
    toggle: Object.freeze({ selector: '.cds--header__menu-toggle', optional: true }),
    icon: Object.freeze({ selector: '.cds--header__menu-toggle svg', optional: true }),
    name: Object.freeze({ selector: 'a.cds--header__name' })
  }),
  mount: function (React, upstream, props) {
    return shell(React, upstream, props);
  },
  cells: Object.freeze([
    { part: 'toggle', prop: 'width', cell: 'control.header_action_size', state: 'collapsible' },
    { part: 'icon', prop: 'fill', cell: 'color.header_menu_button_icon', state: 'collapsible' },
    { part: 'icon', prop: 'width', cell: 'control.header_action_icon_size', state: 'collapsible' },
    { part: 'toggle', prop: 'backgroundColor', cell: 'color.header_action_container_hover', state: 'collapsible', interaction: 'hover' },
    { part: 'toggle', prop: 'backgroundColor', cell: 'color.header_action_container_active', state: 'collapsible', interaction: 'pressed' },
    { part: 'toggle', prop: 'borderTopColor', cell: 'color.focus', state: 'collapsible', interaction: 'focus' },
    { part: 'toggle', prop: 'backgroundColor', cell: 'color.header_action_container_selected', state: 'active' },
    { part: 'toggle', prop: 'borderLeftColor', cell: 'color.header_border', state: 'active' },
    { part: 'icon', prop: 'fill', cell: 'color.header_menu_button_icon', state: 'active' },
    { part: 'name', prop: 'paddingLeft', cell: 'control.header_name_padding_start_toggle', state: 'collapsible' },
    { part: 'name', prop: 'paddingLeft', cell: 'control.header_name_padding_start_toggle', state: 'default' }
  ])
});
