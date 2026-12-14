// Info: Upstream mount for the TableToolbar probe (Plan 0162 U9): the toolbar (`action/_data-table-action.scss:30-54`) at lg and sm, and under its batch bar.
// The table is drawn whole (`data-table-shell.js`).

import { BODY_WIDTH, FIRST_ROW, TABLE_PARTS, TABLE_STATES, table } from './data-table-shell.js';

const NAMES = Object.freeze(['toolbar', 'toolbarSm', 'batch']);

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
    { part: 'toolbar', prop: 'backgroundColor', cell: 'color.data_table_toolbar_container', state: 'toolbar' },
    { part: 'toolbar', prop: 'height', cell: 'size.size_large', state: 'toolbar' },
    { part: 'toolbar', prop: 'height', cell: 'size.size_small', state: 'toolbarSm' },
    { part: 'container', prop: 'paddingTop', cell: 'control.data_table_container_padding_top', state: 'toolbar' }
  ])
});
