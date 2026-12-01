// Info: TableSelectAll public API, as data. The docs generator and the
// accessibility tests read this; the component implements exactly this and
// nothing more.

export default Object.freeze({
  name: 'TableSelectAll',
  props: Object.freeze({
    checked: { type: 'boolean', required: false, description: 'Every row is selected: the checkbox is checked.' },
    indeterminate: { type: 'boolean', required: false, description: 'Some rows are selected: the checkbox draws the mixed mark.' },
    disabled: { type: 'boolean', required: false, description: 'Disables the checkbox.' },
    onSelect: { type: 'function', required: false, description: 'Called with the next checked value when the checkbox is pressed.' },
    accessibilityLabel: { type: 'string', required: false, description: 'Names the checkbox. Default `Select all rows in the table`.' },
    testID: { type: 'string', required: false, description: 'Test identifier forwarded to the checkbox.' }
  }),
  kinds: Object.freeze([]),
  variants: Object.freeze([]),
  tokens: Object.freeze([
    'control.data_table_checkbox_column',
    'control.data_table_checkbox_padding_start',
    'control.data_table_checkbox_padding_end',
    'control.data_table_checkbox_padding_inline_expand',
    'control.data_table_checkbox_padding_block',
    'control.data_table_checkbox_padding_top_xl',
    'control.data_table_checkbox_label_height',
    'control.data_table_checkbox_box_top',
    'size.size_xsmall',
    'border.width_01',
    'spacing.spacing_01',
    'color.data_table_head_container'
  ]),
  colors: Object.freeze([])
});
