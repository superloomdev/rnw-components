// Info: Upstream mount for the TableHead probe (Plan 0162 U9): the head row group's fill (`_data-table.scss:132-136`) at every size.
// The table is drawn whole (`data-table-shell.js`).

import { BODY_WIDTH, FIRST_ROW, TABLE_PARTS, TABLE_STATES, table } from './data-table-shell.js';

const NAMES = Object.freeze(['default', 'xs', 'xl', 'sortable']);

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
    { part: 'head', prop: 'backgroundColor', cell: 'color.data_table_head_container' },
    { part: 'head', prop: 'type', cell: 'type.data_table_head' },
    { part: 'headRow', prop: 'height', cell: 'size.size_large' },
    { part: 'headRow', prop: 'height', cell: 'size.size_xsmall', state: 'xs' },
    { part: 'headRow', prop: 'height', cell: 'size.size_xlarge', state: 'xl' }
  ])
});
