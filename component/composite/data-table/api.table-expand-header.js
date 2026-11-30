// Info: TableExpandHeader public API, as data. The docs generator and the
// accessibility tests read this; the component implements exactly this and
// nothing more.

export default Object.freeze({
  name: 'TableExpandHeader',
  props: Object.freeze({
    enableToggle: { type: 'boolean', required: false, description: 'Draws the expand-all button.' },
    isExpanded: { type: 'boolean', required: false, description: 'Every row expanded: the chevron points up.' },
    onExpand: { type: 'function', required: false, description: 'Called when the expand-all button is pressed.' },
    accessibilityLabel: { type: 'string', required: false, description: 'The expand-all button\'s label.' },
    testID: { type: 'string', required: false, description: 'Test identifier forwarded to the cell.' }
  }),
  kinds: Object.freeze([]),
  variants: Object.freeze([]),
  tokens: Object.freeze([
    'border.width_01',
    'control.data_table_expand_button_padding_inline',
    'size.icon_01',
    'control.data_table_expand_padding_block',
    'control.data_table_expand_padding_block_md',
    'control.data_table_expand_padding_block_sm',
    'control.data_table_expand_padding_bottom_xl',
    'control.data_table_expand_padding_start',
    'control.data_table_expand_padding_top_xl',
    'border.width_02',
    'color.data_table_expand_icon',
    'color.focus'
  ]),
  colors: Object.freeze([])
});
