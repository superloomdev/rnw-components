// Info: Upstream mount for the TableExpandRow probe (Plan 0162 U9): a parent row collapsed, expanded, expanded and hovered (`expandable/_data-table-expandable.scss:103-197`), its button focused (`:303-306`), at every size, and expanded and selected (`:371-468`).
// The table is drawn whole (`data-table-shell.js`).

import { BODY_WIDTH, FIRST_ROW, TABLE_PARTS, TABLE_STATES, table } from './data-table-shell.js';

const NAMES = Object.freeze(['expandable', 'expanded', 'expandedHover', 'expandedFirst', 'expandFocus', 'expandXs', 'expandSm', 'expandMd', 'expandXl', 'expandSelected']);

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
    { part: 'expandCells', index: 0, prop: 'borderBottomColor', cell: 'color.data_table_border', state: 'expandable' },
    { part: 'expandCells', index: 0, prop: 'paddingLeft', cell: 'control.data_table_expand_padding_start', state: 'expandable' },
    { part: 'expandButtons', index: 0, prop: 'paddingLeft', cell: 'control.data_table_expand_button_padding_inline', state: 'expandable' },
    { part: 'expandIcons', index: 0, prop: 'fill', cell: 'color.data_table_expand_icon', state: 'expandable' },
    { part: 'expandIcons', index: 0, prop: 'transform', cell: 'color.data_table_expand_icon', state: 'expandable', read: true },
    { part: 'expandIcons', index: 1, prop: 'transform', cell: 'color.data_table_expand_icon', state: 'expanded', read: true },
    { part: 'cells', index: 5, prop: 'borderBottomColor', cell: 'color.data_table_border', state: 'expanded' },
    { part: 'cells', index: 0, prop: 'borderTopColor', cell: 'color.data_table_border', state: 'expandable' },
    { part: 'cells', index: 5, prop: 'backgroundColor', cell: 'color.data_table_row_container_hover', state: 'expandedHover', interaction: 'hover' },
    { part: 'cells', index: 5, prop: 'color', cell: 'color.data_table_cell_label_hover', state: 'expandedHover', interaction: 'hover' },
    { part: 'expandButtons', index: 0, prop: 'boxShadow', cell: 'color.focus', state: 'expandFocus', interaction: 'focus', read: true },
    { part: 'rows', index: 1, prop: 'backgroundColor', cell: 'color.data_table_row_container_selected', state: 'expandSelected' },
    { part: 'cells', index: 5, prop: 'borderBottomColor', cell: 'color.data_table_row_container_selected', state: 'expandSelected', read: true },
    { part: 'expandCells', index: 0, prop: 'width', cell: 'size.size_xsmall', state: 'expandXs' },
    { part: 'expandCells', index: 0, prop: 'width', cell: 'size.size_medium', state: 'expandMd' },
    { part: 'expandCells', index: 0, prop: 'paddingTop', cell: 'control.data_table_expand_padding_top_xl', state: 'expandXl' }
  ])
});
