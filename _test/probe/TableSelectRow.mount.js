// Info: Upstream mount for the TableSelectRow probe (Plan 0162 U9): a row's checkbox cell unchecked, checked (its row selected), hovered, at sm and xl, and the radio form (`_data-table.scss:523-536`) unchecked, checked and extra large.
// The table is drawn whole (`data-table-shell.js`).

import { BODY_WIDTH, FIRST_ROW, TABLE_PARTS, TABLE_STATES, table } from './data-table-shell.js';

const NAMES = Object.freeze(['selection', 'selectionSome', 'selectionHover', 'selectionSm', 'selectionXl', 'radio', 'radioChecked', 'radioXl']);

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
    { part: 'checkboxCells', index: 1, prop: 'width', cell: 'control.data_table_checkbox_column', state: 'selection' },
    { part: 'checkboxCells', index: 1, prop: 'paddingLeft', cell: 'control.data_table_checkbox_padding_start', state: 'selection' },
    { part: 'checkboxCells', index: 1, prop: 'paddingRight', cell: 'control.data_table_checkbox_padding_end', state: 'selection' },
    { part: 'checkboxCells', index: 1, prop: 'borderBottomColor', cell: 'color.data_table_border', state: 'selection' },
    { part: 'rows', index: 1, prop: 'backgroundColor', cell: 'color.data_table_row_container_selected', state: 'selectionSome' },
    { part: 'rows', index: 0, prop: 'backgroundColor', cell: 'color.data_table_row_container_hover', state: 'selectionHover', interaction: 'hover' },
    { part: 'checkboxCells', index: 1, prop: 'paddingTop', cell: 'control.data_table_checkbox_padding_block', state: 'selectionSm' },
    { part: 'checkboxCells', index: 1, prop: 'paddingTop', cell: 'control.data_table_checkbox_padding_top_xl', state: 'selectionXl' },
    { part: 'checkboxCells', index: 1, prop: 'width', cell: 'control.data_table_radio_column', state: 'radio' },
    { part: 'checkboxCells', index: 0, prop: 'width', cell: 'control.data_table_radio_column', state: 'radio', read: true },
    { part: 'radioAppearances', index: 0, prop: 'marginRight', cell: 'control.data_table_radio_margin_end', state: 'radio', read: true },
    { part: 'checkboxCells', index: 1, prop: 'paddingTop', cell: 'control.data_table_radio_padding_top_xl', state: 'radioXl' }
  ])
});
