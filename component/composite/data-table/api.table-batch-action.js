// Info: TableBatchAction public API, as data. The docs generator and the
// accessibility tests read this; the component implements exactly this and
// nothing more.

export default Object.freeze({
  name: 'TableBatchAction',
  props: Object.freeze({
    children: { type: 'string', required: false, description: 'The action\'s label; it names the button.' },
    icon: { type: 'string', required: false, description: 'Semantic icon name drawn after the label. Default `add_filled`.' },
    onPress: { type: 'function', required: false, description: 'Called on activation.' },
    testID: { type: 'string', required: false, description: 'Test identifier forwarded to the button.' }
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
    'size.size_large'
  ]),
  colors: Object.freeze([])
});
