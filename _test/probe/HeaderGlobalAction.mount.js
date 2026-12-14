// Info: Upstream mount for the HeaderGlobalAction probe (Plan 0162 U5): one
// action in the global bar of a Header, at rest and active
// (`_header.scss:48-130`). The action is a ghost icon-only Button with the
// header's own fills, borders and ink.

import { BODY_WIDTH, shell } from './header-shell.js';

export default Object.freeze({
  bodyWidth: BODY_WIDTH,
  bodyHeight: 120,
  stage: true,
  states: Object.freeze({
    'default': { actions: [{ icon: 'search', label: 'Search' }] },
    'active': { actions: [{ icon: 'search', label: 'Search', isActive: true }] }
  }),
  target: '.cds--header__global .cds--header__action',
  interactions: Object.freeze(['hover', 'focus', 'pressed']),
  parts: Object.freeze({
    action: Object.freeze({ selector: '.cds--header__global .cds--header__action' }),
    icon: Object.freeze({ selector: '.cds--header__global .cds--header__action svg' }),
    tooltip: Object.freeze({ selector: '.cds--header__global .cds--popover-content', optional: true })
  }),
  mount: function (React, upstream, props) {
    return shell(React, upstream, props);
  },
  cells: Object.freeze([
    { part: 'action', prop: 'height', cell: 'control.header_action_size' },
    { part: 'action', prop: 'borderTopColor', cell: 'color.header_action_border' },
    { part: 'icon', prop: 'fill', cell: 'color.header_action_icon' },
    { part: 'action', prop: 'backgroundColor', cell: 'color.header_action_container_hover', interaction: 'hover' },
    { part: 'icon', prop: 'fill', cell: 'color.header_action_icon_hover', interaction: 'hover' },
    { part: 'action', prop: 'backgroundColor', cell: 'color.header_action_container_active', interaction: 'pressed' },
    { part: 'icon', prop: 'fill', cell: 'color.header_action_icon_active', interaction: 'pressed' },
    { part: 'action', prop: 'borderTopColor', cell: 'color.focus', interaction: 'focus' },
    { part: 'action', prop: 'borderTopWidth', cell: 'border.width_01', interaction: 'focus' },
    { part: 'action', prop: 'backgroundColor', cell: 'color.header_action_container_selected', state: 'active' },
    { part: 'action', prop: 'borderLeftColor', cell: 'color.header_border', state: 'active' },
    { part: 'action', prop: 'borderBottomColor', cell: 'color.header_action_border', state: 'active' },
    { part: 'icon', prop: 'fill', cell: 'color.header_action_icon_selected', state: 'active' }
  ])
});
