// Info: Upstream mount for the TableToolbarAction probe (Plan 0162 U9): the toolbar menu's items (`action/_data-table-action.scss:282-285`), the menu open.
// The table is drawn whole (`data-table-shell.js`).

import { BODY_WIDTH, FIRST_ROW, TABLE_PARTS, TABLE_STATES, table } from './data-table-shell.js';

const NAMES = Object.freeze(['toolbar', 'toolbarMenuOpen']);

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
    { part: 'toolbarMenu', prop: 'backgroundColor', cell: 'color.data_table_toolbar_menu_container', state: 'toolbarMenuOpen', interaction: 'open' },
    { part: 'toolbarMenuItems', index: 0, prop: 'type', cell: 'type.list_item', state: 'toolbarMenuOpen', interaction: 'open', read: true },
    { part: 'toolbarMenuItems', index: 0, prop: 'height', cell: 'control.list_item_height', state: 'toolbarMenuOpen', interaction: 'open', read: true }
  ])
});
