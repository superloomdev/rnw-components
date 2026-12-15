// Info: Upstream mount for the Table probe (Plan 0162 U9): every size (`_data-table.scss:627-757`: row heights 24 / 32 / 40 / 48 / 64 and their paddings), zebra at rest and hovered (`:406-445`), sortable.
// The table is drawn whole (`data-table-shell.js`).

import { BODY_WIDTH, FIRST_ROW, TABLE_PARTS, TABLE_STATES, table } from './data-table-shell.js';

const NAMES = Object.freeze(['default', 'xs', 'sm', 'md', 'xl', 'zebra', 'zebraHover', 'sortable']);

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
    { part: 'rows', index: 0, prop: 'height', cell: 'size.size_large' },
    { part: 'rows', index: 0, prop: 'height', cell: 'size.size_xsmall', state: 'xs' },
    { part: 'rows', index: 0, prop: 'height', cell: 'size.size_small', state: 'sm' },
    { part: 'rows', index: 0, prop: 'height', cell: 'size.size_medium', state: 'md' },
    { part: 'rows', index: 0, prop: 'height', cell: 'size.size_xlarge', state: 'xl' },
    { part: 'headRow', prop: 'height', cell: 'size.size_large' },
    { part: 'cells', index: 0, prop: 'paddingTop', cell: 'control.data_table_cell_padding_block_xs', state: 'xs' },
    { part: 'cells', index: 0, prop: 'paddingTop', cell: 'control.data_table_cell_padding_top_sm', state: 'sm' },
    { part: 'cells', index: 0, prop: 'paddingBottom', cell: 'control.data_table_cell_padding_bottom_sm', state: 'sm' },
    { part: 'cells', index: 0, prop: 'paddingTop', cell: 'control.data_table_cell_padding_top_sm', state: 'md' },
    { part: 'cells', index: 0, prop: 'paddingBottom', cell: 'control.data_table_cell_padding_bottom_sm', state: 'md' },
    { part: 'cells', index: 0, prop: 'paddingTop', cell: 'control.data_table_cell_padding_block_xl', state: 'xl' },
    { part: 'cells', index: 0, prop: 'paddingBottom', cell: 'control.data_table_cell_padding_block_xl', state: 'xl' },
    { part: 'headerLabels', index: 0, prop: 'paddingTop', cell: 'control.data_table_head_padding_block_xs', state: 'xs' },
    { part: 'headerLabels', index: 0, prop: 'paddingTop', cell: 'control.data_table_head_padding_block_sm', state: 'sm' },
    { part: 'headerLabels', index: 0, prop: 'paddingTop', cell: 'control.data_table_head_padding_block_sm', state: 'md' },
    { part: 'headerLabels', index: 0, prop: 'paddingTop', cell: 'control.data_table_head_padding_block_xl', state: 'xl' },
    { part: 'rows', index: 1, prop: 'backgroundColor', cell: 'color.data_table_zebra_container', state: 'zebra' },
    { part: 'cells', index: 3, prop: 'borderBottomColor', cell: 'color.data_table_zebra_container', state: 'zebra' },
    { part: 'cells', index: 0, prop: 'borderBottomColor', cell: 'color.data_table_container', state: 'zebra' },
    { part: 'rows', index: 1, prop: 'backgroundColor', cell: 'color.data_table_row_container_hover', state: 'zebraHover' },
    { part: 'cells', index: 3, prop: 'borderBottomColor', cell: 'color.data_table_row_container_hover', state: 'zebraHover' },
    { part: 'table', prop: 'width', cell: 'control.data_table_width', read: true }
  ])
});
