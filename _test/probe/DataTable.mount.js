// Info: Upstream mount for the DataTable probe (Plan 0162 U9): the DataTable stories' compositions: plain, titled, sortable at rest and sorted, zebra, extra small.
// The table is drawn whole (`data-table-shell.js`).

import { BODY_WIDTH, FIRST_ROW, TABLE_PARTS, TABLE_STATES, table } from './data-table-shell.js';

const NAMES = Object.freeze(['default', 'titled', 'sortable', 'sortAscending', 'zebra', 'xs']);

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
    { part: 'headers', index: 0, prop: 'backgroundColor', cell: 'color.data_table_head_container' },
    { part: 'body', prop: 'backgroundColor', cell: 'color.data_table_container' },
    { part: 'cells', index: 0, prop: 'color', cell: 'color.data_table_cell_label' },
    { part: 'rows', index: 0, prop: 'height', cell: 'size.size_large' },
    { part: 'table', prop: 'width', cell: 'control.data_table_width', read: true }
  ])
});
