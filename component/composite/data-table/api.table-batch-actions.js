// Info: TableBatchActions public API, as data. The docs generator and the
// accessibility tests read this; the component implements exactly this and
// nothing more.

export default Object.freeze({
  name: 'TableBatchActions',
  props: Object.freeze({
    shouldShowBatchActions: { type: 'boolean', required: false, description: 'The bar shows over the toolbar.' },
    totalSelected: { type: 'number', required: false, description: 'How many rows are selected; the summary says so.' },
    totalCount: { type: 'number', required: false, description: 'How many rows the table has; the select-all button says so.' },
    onSelectAll: { type: 'function', required: false, description: 'Draws the select-all button and is called when it is pressed.' },
    onCancel: { type: 'function', required: false, description: 'Called when the cancel button is pressed.' },
    actions: { type: 'array', required: false, description: 'Data: `{ label, icon, onPress }` per action after the children.' },
    children: { type: 'node', required: false, description: 'The actions (TableBatchAction), or one TableActionList.' },
    testID: { type: 'string', required: false, description: 'Test identifier forwarded to the bar.' }
  }),
  kinds: Object.freeze([]),
  variants: Object.freeze([]),
  tokens: Object.freeze([
    'control.data_table_batch_action_padding_inline',
    'control.data_table_batch_icon_gap',
    'size.icon_01',
    'border.width_01',
    'border.width_02',
    'control.data_table_batch_cancel_rule_height',
    'type.data_table_batch_label',
    'color.data_table_batch_label',
    'color.data_table_batch_icon',
    'color.data_table_batch_container',
    'color.data_table_batch_action_hover',
    'color.data_table_batch_focus',
    'size.size_xsmall',
    'size.size_small',
    'size.size_large',
    'control.data_table_batch_padding_inline',
    'control.data_table_batch_divider_gap'
  ]),
  colors: Object.freeze([])
});
