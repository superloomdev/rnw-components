// Info: Upstream mount for the TableBody probe (Plan 0162 U9): the body row group's fill (`_data-table.scss:138-143`).
// The table is drawn whole (`data-table-shell.js`).

import { BODY_WIDTH, FIRST_ROW, TABLE_PARTS, TABLE_STATES, table } from './data-table-shell.js';

const NAMES = Object.freeze(['default', 'zebra']);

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
    { part: 'body', prop: 'backgroundColor', cell: 'color.data_table_container' },
    { part: 'body', prop: 'type', cell: 'type.data_table_cell' }
  ])
});
