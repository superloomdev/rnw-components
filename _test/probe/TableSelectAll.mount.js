// Info: Upstream mount for the TableSelectAll probe (Plan 0162 U9): the head's select-all checkbox cell (`_data-table.scss:450-483`) unchecked, indeterminate, checked, at every size (`:647-730`), and after an expand column (`expandable/_data-table-expandable.scss:214-240`).
// The table is drawn whole (`data-table-shell.js`).

import { BODY_WIDTH, FIRST_ROW, TABLE_PARTS, TABLE_STATES, table } from './data-table-shell.js';

const NAMES = Object.freeze(['selection', 'selectionSome', 'selectionAll', 'selectionXs', 'selectionSm', 'selectionMd', 'selectionXl', 'selectionExpand']);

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
    { part: 'checkboxCells', index: 0, prop: 'width', cell: 'control.data_table_checkbox_column', state: 'selection' },
    { part: 'checkboxCells', index: 0, prop: 'paddingLeft', cell: 'control.data_table_checkbox_padding_start', state: 'selection' },
    { part: 'checkboxCells', index: 0, prop: 'paddingRight', cell: 'control.data_table_checkbox_padding_end', state: 'selection' },
    { part: 'checkboxCells', index: 0, prop: 'backgroundColor', cell: 'color.data_table_head_container', state: 'selection' },
    { part: 'checkboxLabels', index: 0, prop: 'minHeight', cell: 'control.data_table_checkbox_label_height', state: 'selection' },
    { part: 'checkboxBoxes', index: 0, prop: 'marginTop', cell: 'control.data_table_checkbox_box_top', state: 'selection' },
    { part: 'checkboxCells', index: 0, prop: 'paddingTop', cell: 'control.data_table_checkbox_padding_block', state: 'selectionSm' },
    { part: 'checkboxCells', index: 0, prop: 'paddingTop', cell: 'control.data_table_checkbox_padding_block', state: 'selectionMd' },
    { part: 'checkboxCells', index: 0, prop: 'paddingTop', cell: 'control.data_table_checkbox_padding_block_xs', state: 'selectionXs', read: true },
    { part: 'checkboxCells', index: 0, prop: 'paddingTop', cell: 'control.data_table_checkbox_padding_top_xl', state: 'selectionXl' },
    { part: 'checkboxCells', index: 0, prop: 'paddingLeft', cell: 'control.data_table_checkbox_padding_inline_expand', state: 'selectionExpand' },
    { part: 'headers', index: 2, prop: 'paddingLeft', cell: 'control.data_table_expand_padding_start', state: 'selectionExpand' }
  ])
});
