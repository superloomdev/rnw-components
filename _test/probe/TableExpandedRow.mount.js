// Info: Upstream mount for the TableExpandedRow probe (Plan 0162 U9): the child row under an expanded parent (`expandable/_data-table-expandable.scss:67-123`), hovered with its parent, under the first row, at the extreme sizes, and under a selection column (`:81-101`).
// The table is drawn whole (`data-table-shell.js`).

import { BODY_WIDTH, FIRST_ROW, TABLE_PARTS, TABLE_STATES, table } from './data-table-shell.js';

const NAMES = Object.freeze(['expanded', 'expandedHover', 'expandedFirst', 'expandXs', 'expandXl', 'expandSelected', 'selectionExpand']);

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
    { part: 'childCells', index: 0, prop: 'paddingLeft', cell: 'control.data_table_expanded_padding_start', state: 'expanded' },
    { part: 'childCells', index: 0, prop: 'borderBottomColor', cell: 'color.data_table_border', state: 'expanded' },
    { part: 'childCells', index: 0, prop: 'color', cell: 'color.data_table_cell_label', state: 'expanded' },
    { part: 'childInners', index: 0, prop: 'paddingTop', cell: 'control.data_table_expanded_padding_top', state: 'expanded' },
    { part: 'childInners', index: 0, prop: 'paddingBottom', cell: 'control.data_table_expanded_padding_bottom', state: 'expanded' },
    { part: 'childCells', index: 0, prop: 'backgroundColor', cell: 'color.data_table_row_container_hover', state: 'expandedHover', interaction: 'hover' },
    { part: 'childCells', index: 0, prop: 'backgroundColor', cell: 'color.data_table_row_container_hover', state: 'expandSelected' },
    { part: 'childCells', index: 0, prop: 'borderTopColor', cell: 'color.data_table_row_border_selected', state: 'expandSelected' },
    { part: 'childCells', index: 0, prop: 'paddingLeft', cell: 'control.data_table_expanded_padding_start_selection', state: 'selectionExpand' }
  ])
});
