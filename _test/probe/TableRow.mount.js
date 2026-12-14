// Info: Upstream mount for the TableRow probe (Plan 0162 U9): a row at rest, hovered (`_data-table.scss:157-168`), selected, selected and hovered, selected first and last (`:539-615`), zebra.
// The table is drawn whole (`data-table-shell.js`).

import { BODY_WIDTH, FIRST_ROW, TABLE_PARTS, TABLE_STATES, table } from './data-table-shell.js';

const NAMES = Object.freeze(['default', 'hover', 'selected', 'selectedHover', 'selectedFirst', 'selectedLast', 'zebra', 'zebraHover']);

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
    { part: 'cells', index: 0, prop: 'borderBottomColor', cell: 'color.data_table_border' },
    { part: 'cells', index: 0, prop: 'borderBottomWidth', cell: 'border.width_01' },
    { part: 'cells', index: 0, prop: 'borderTopColor', cell: 'color.data_table_container' },
    { part: 'rows', index: 0, prop: 'backgroundColor', cell: 'color.data_table_row_container_hover', state: 'hover', interaction: 'hover' },
    { part: 'cells', index: 0, prop: 'color', cell: 'color.data_table_cell_label_hover', state: 'hover', interaction: 'hover' },
    { part: 'cells', index: 0, prop: 'borderBottomColor', cell: 'color.data_table_row_container_hover', state: 'hover', interaction: 'hover' },
    { part: 'rows', index: 1, prop: 'backgroundColor', cell: 'color.data_table_row_container_selected', state: 'selected' },
    { part: 'cells', index: 3, prop: 'borderBottomColor', cell: 'color.data_table_row_border_selected', state: 'selected' },
    { part: 'cells', index: 3, prop: 'borderTopColor', cell: 'color.data_table_row_container_selected', state: 'selected' },
    { part: 'cells', index: 3, prop: 'color', cell: 'color.data_table_cell_label_hover', state: 'selected' },
    { part: 'rows', index: 1, prop: 'backgroundColor', cell: 'color.data_table_row_container_selected_hover', state: 'selectedHover', interaction: 'hover' },
    { part: 'cells', index: 3, prop: 'borderBottomColor', cell: 'color.data_table_row_container_selected_hover', state: 'selectedHover', interaction: 'hover' },
    { part: 'cells', index: 0, prop: 'borderTopColor', cell: 'color.data_table_row_border_selected_first', state: 'selectedFirst' },
    { part: 'cells', index: 6, prop: 'borderBottomColor', cell: 'color.data_table_row_container_selected', state: 'selectedLast' }
  ])
});
