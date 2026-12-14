// Info: Upstream mount for the TableToolbarMenu probe (Plan 0162 U9): the toolbar's settings menu trigger (`action/_data-table-action.scss:202-277`) at rest, hovered, focused, open, small.
// The table is drawn whole (`data-table-shell.js`).

import { BODY_WIDTH, FIRST_ROW, TABLE_PARTS, TABLE_STATES, table } from './data-table-shell.js';

const NAMES = Object.freeze(['toolbar', 'toolbarActionHover', 'toolbarActionFocus', 'toolbarMenuOpen', 'toolbarSm']);

export default Object.freeze({
  bodyWidth: BODY_WIDTH,
  states: Object.freeze(NAMES.reduce(function (out, name) {
    out[name] = TABLE_STATES[name];
    return out;
  }, {})),
  target: FIRST_ROW,
  interactions: Object.freeze([]),
  parts: TABLE_PARTS,
  mount: table,
  cells: Object.freeze([
    { part: 'toolbarActions', index: 0, prop: 'width', cell: 'size.size_large', state: 'toolbar' },
    { part: 'toolbarActions', index: 0, prop: 'height', cell: 'size.size_large', state: 'toolbar' },
    { part: 'toolbarActionIcons', index: 0, prop: 'fill', cell: 'color.data_table_toolbar_icon', state: 'toolbar' },
    { part: 'toolbarActionIcons', index: 0, prop: 'width', cell: 'size.icon_01', state: 'toolbar' },
    { part: 'toolbarActions', index: 0, prop: 'backgroundColor', cell: 'color.data_table_toolbar_action_hover', state: 'toolbarActionHover', interaction: 'hover' },
    { part: 'toolbarActions', index: 0, prop: 'outlineColor', cell: 'color.focus', state: 'toolbarActionFocus', interaction: 'focus' },
    { part: 'toolbarActions', index: 0, prop: 'backgroundColor', cell: 'color.data_table_toolbar_action_open', state: 'toolbarMenuOpen', interaction: 'open' },
    { part: 'toolbarActions', index: 0, prop: 'width', cell: 'size.size_small', state: 'toolbarSm' }
  ])
});
