// Info: Upstream mount for the TableBatchAction probe (Plan 0162 U9): the batch bar's actions (`action/_data-table-action.scss:373-457`) at rest, hovered, focused, small, and the cancel button's rule.
// The table is drawn whole (`data-table-shell.js`).

import { BODY_WIDTH, FIRST_ROW, TABLE_PARTS, TABLE_STATES, table } from './data-table-shell.js';

const NAMES = Object.freeze(['batch', 'batchActionHover', 'batchActionFocus', 'batchCancelHover', 'batchSm']);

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
    { part: 'actions', index: 0, prop: 'color', cell: 'color.data_table_batch_label', state: 'batch' },
    { part: 'actions', index: 0, prop: 'backgroundColor', cell: 'color.data_table_batch_container', state: 'batch' },
    { part: 'actions', index: 0, prop: 'paddingLeft', cell: 'control.data_table_batch_action_padding_inline', state: 'batch' },
    { part: 'actions', index: 0, prop: 'paddingRight', cell: 'control.data_table_batch_action_padding_inline', state: 'batch' },
    { part: 'actions', index: 0, prop: 'height', cell: 'size.size_large', state: 'batch' },
    { part: 'actionIcons', index: 0, prop: 'fill', cell: 'color.data_table_batch_icon', state: 'batch' },
    { part: 'actionIcons', index: 0, prop: 'marginLeft', cell: 'control.data_table_batch_icon_gap', state: 'batch' },
    { part: 'actions', index: 0, prop: 'backgroundColor', cell: 'color.data_table_batch_action_hover', state: 'batchActionHover', interaction: 'hover' },
    { part: 'actions', index: 0, prop: 'outlineColor', cell: 'color.data_table_batch_focus', state: 'batchActionFocus', interaction: 'focus' },
    { part: 'actions', index: 0, prop: 'outlineWidth', cell: 'border.width_02', state: 'batchActionFocus', interaction: 'focus' },
    { part: 'cancelRule', prop: 'backgroundColor', cell: 'color.data_table_batch_label', state: 'batch' },
    { part: 'cancelRule', prop: 'height', cell: 'control.data_table_batch_cancel_rule_height', state: 'batch' },
    { part: 'cancelRule', prop: 'opacity', cell: 'color.data_table_batch_label', state: 'batchCancelHover', interaction: 'hover', read: true },
    { part: 'actions', index: 0, prop: 'height', cell: 'size.size_small', state: 'batchSm' }
  ])
});
