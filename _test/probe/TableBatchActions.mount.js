// Info: Upstream mount for the TableBatchActions probe (Plan 0162 U9): the batch bar over the toolbar (`action/_data-table-action.scss:341-370,459-519`) with two rows, one row, the select-all button, small.
// The table is drawn whole (`data-table-shell.js`).

import { BODY_WIDTH, FIRST_ROW, TABLE_PARTS, TABLE_STATES, table } from './data-table-shell.js';

const NAMES = Object.freeze(['batch', 'batchOne', 'batchSelectAll', 'batchSm']);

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
    { part: 'batch', prop: 'backgroundColor', cell: 'color.data_table_batch_container', state: 'batch' },
    { part: 'batch', prop: 'height', cell: 'size.size_large', state: 'batch' },
    { part: 'batchSummary', prop: 'paddingLeft', cell: 'control.data_table_batch_padding_inline', state: 'batch' },
    { part: 'batchSummary', prop: 'paddingRight', cell: 'control.data_table_batch_padding_inline', state: 'batch' },
    { part: 'batchLabel', prop: 'type', cell: 'type.data_table_batch_label', state: 'batch' },
    { part: 'batchLabel', prop: 'color', cell: 'color.data_table_batch_label', state: 'batch' },
    { part: 'batchDivider', prop: 'paddingLeft', cell: 'control.data_table_batch_divider_gap', state: 'batchSelectAll' },
    { part: 'batchSelectAll', prop: 'color', cell: 'color.data_table_batch_label', state: 'batchSelectAll' },
    { part: 'batch', prop: 'height', cell: 'size.size_small', state: 'batchSm' }
  ])
});
