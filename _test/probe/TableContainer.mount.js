// Info: Upstream mount for the TableContainer probe (Plan 0162 U9): the container with a title and description (`_data-table.scss:32-36,88-121`), a title alone, a description past its 80ch cap, and none.
// The table is drawn whole (`data-table-shell.js`).

import { BODY_WIDTH, FIRST_ROW, TABLE_PARTS, TABLE_STATES, table } from './data-table-shell.js';

const NAMES = Object.freeze(['default', 'titled', 'titleOnly', 'longDescription']);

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
    { part: 'container', prop: 'paddingTop', cell: 'control.data_table_container_padding_top' },
    { part: 'header', prop: 'backgroundColor', cell: 'color.data_table_header_container', state: 'titled' },
    { part: 'header', prop: 'paddingTop', cell: 'control.data_table_header_padding_top', state: 'titled' },
    { part: 'header', prop: 'paddingBottom', cell: 'control.data_table_header_padding_bottom', state: 'titled' },
    { part: 'header', prop: 'paddingLeft', cell: 'control.data_table_header_padding_inline', state: 'titled' },
    { part: 'header', prop: 'paddingRight', cell: 'control.data_table_header_padding_inline', state: 'titled' },
    { part: 'title', prop: 'type', cell: 'type.data_table_title', state: 'titled' },
    { part: 'title', prop: 'color', cell: 'color.data_table_title', state: 'titled' },
    { part: 'description', prop: 'type', cell: 'type.data_table_description', state: 'titled' },
    { part: 'description', prop: 'color', cell: 'color.data_table_description', state: 'titled' },
    { part: 'description', prop: 'maxWidth', cell: 'control.data_table_description_max_width', state: 'longDescription' }
  ])
});
