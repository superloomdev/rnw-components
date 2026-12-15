// Info: Upstream mount for the TableCell probe (Plan 0162 U9): a body cell at every size (`_data-table.scss:255-265`, `:627-757`).
// The table is drawn whole (`data-table-shell.js`).

import { BODY_WIDTH, FIRST_ROW, TABLE_PARTS, TABLE_STATES, table } from './data-table-shell.js';

const NAMES = Object.freeze(['default', 'xs', 'sm', 'md', 'xl']);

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
    { part: 'cells', index: 0, prop: 'type', cell: 'type.data_table_cell' },
    { part: 'cells', index: 0, prop: 'color', cell: 'color.data_table_cell_label' },
    { part: 'cells', index: 0, prop: 'paddingLeft', cell: 'control.data_table_cell_padding_inline' },
    { part: 'cells', index: 0, prop: 'paddingRight', cell: 'control.data_table_cell_padding_inline' },
    { part: 'cells', index: 0, prop: 'paddingTop', cell: 'control.data_table_cell_padding_block_lg', read: true },
    { part: 'cells', index: 0, prop: 'paddingTop', cell: 'control.data_table_cell_padding_block_xs', state: 'xs' },
    { part: 'cells', index: 0, prop: 'paddingTop', cell: 'control.data_table_cell_padding_top_sm', state: 'sm' },
    { part: 'cells', index: 0, prop: 'paddingBottom', cell: 'control.data_table_cell_padding_bottom_sm', state: 'md' },
    { part: 'cells', index: 0, prop: 'paddingTop', cell: 'control.data_table_cell_padding_block_xl', state: 'xl' }
  ])
});
