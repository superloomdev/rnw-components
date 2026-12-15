// Info: Upstream mount for the HeaderPanel probe (Plan 0162 U5): the panel
// at the end edge of its layer space under the header, expanded (256 wide,
// the inline borders, the layer fill) and collapsed (0 wide,
// `header-panel/_header-panel.scss:22-41`).

import { BODY_WIDTH, shell } from './header-shell.js';

export default Object.freeze({
  bodyWidth: BODY_WIDTH,
  bodyHeight: 320,
  stage: true,
  states: Object.freeze({
    'expanded': { actions: [{ icon: 'user', label: 'Account', isActive: true }], panel: { expanded: true, text: 'Signed in as Ada' } },
    'collapsed': { actions: [{ icon: 'user', label: 'Account' }], panel: { expanded: false, text: 'Signed in as Ada' } }
  }),
  target: '.cds--header-panel',
  interactions: Object.freeze([]),
  parts: Object.freeze({
    panel: Object.freeze({ selector: '.cds--header-panel' })
  }),
  mount: function (React, upstream, props) {
    return shell(React, upstream, props);
  },
  cells: Object.freeze([
    { part: 'panel', prop: 'backgroundColor', cell: 'color.header_panel_container' },
    { part: 'panel', prop: 'color', cell: 'color.header_panel_label' },
    { part: 'panel', prop: 'width', cell: 'control.header_panel_width' },
    { part: 'panel', prop: 'y', cell: 'control.header_height', read: true },
    { part: 'panel', prop: 'borderLeftColor', cell: 'color.header_border' },
    { part: 'panel', prop: 'borderLeftWidth', cell: 'border.width_01' },
    { part: 'panel', prop: 'width', cell: 'control.header_panel_width', state: 'collapsed', read: true }
  ])
});
