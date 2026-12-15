// Info: Upstream mount for the TableExpandHeader probe (Plan 0162 U9): the expand column's head cell (`expandable/_data-table-expandable.scss:242-246`, `_data-table.scss:471-517`) blank and with its expand-all toggle, at every size.
// The table is drawn whole (`data-table-shell.js`).

import { BODY_WIDTH, FIRST_ROW, TABLE_PARTS, TABLE_STATES, table } from './data-table-shell.js';

const NAMES = Object.freeze(['expandable', 'expandToggle', 'expandToggleAll', 'expandXs', 'expandSm', 'expandMd', 'expandXl']);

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
    { part: 'expandHeaders', index: 0, prop: 'width', cell: 'control.data_table_expand_column', state: 'expandable' },
    { part: 'expandHeaders', index: 0, prop: 'paddingLeft', cell: 'control.data_table_expand_padding_start', state: 'expandable' },
    { part: 'expandHeaders', index: 0, prop: 'paddingTop', cell: 'control.data_table_expand_padding_start', state: 'expandable' },
    { part: 'expandHeaders', index: 0, prop: 'paddingRight', cell: 'control.data_table_expand_padding_end', state: 'expandable', read: true },
    { part: 'expandHeaders', index: 0, prop: 'backgroundColor', cell: 'color.data_table_head_container', state: 'expandable' },
    { part: 'expandButtons', index: 0, prop: 'paddingLeft', cell: 'control.data_table_expand_button_padding_inline', state: 'expandToggle' },
    { part: 'expandIcons', index: 0, prop: 'fill', cell: 'color.data_table_expand_icon', state: 'expandToggle' },
    { part: 'expandIcons', index: 0, prop: 'transform', cell: 'color.data_table_expand_icon', state: 'expandToggleAll', read: true },
    { part: 'expandHeaders', index: 0, prop: 'width', cell: 'size.size_xsmall', state: 'expandXs' },
    { part: 'expandHeaders', index: 0, prop: 'paddingTop', cell: 'control.data_table_expand_padding_block_sm', state: 'expandSm', read: true },
    { part: 'expandHeaders', index: 0, prop: 'width', cell: 'size.size_medium', state: 'expandMd' },
    { part: 'expandHeaders', index: 0, prop: 'paddingTop', cell: 'control.data_table_expand_padding_block_md', state: 'expandMd' },
    { part: 'expandHeaders', index: 0, prop: 'paddingTop', cell: 'control.data_table_expand_padding_top_xl', state: 'expandXl' },
    { part: 'expandHeaders', index: 0, prop: 'paddingBottom', cell: 'control.data_table_expand_padding_bottom_xl', state: 'expandXl' }
  ])
});
