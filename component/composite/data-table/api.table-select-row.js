// Info: TableSelectRow public API, as data. The docs generator and the
// accessibility tests read this; the component implements exactly this and
// nothing more.

export default Object.freeze({
  name: 'TableSelectRow',
  props: Object.freeze({
    checked: { type: 'boolean', required: false, description: 'The row is selected: the control is checked.' },
    radio: { type: 'boolean', required: false, description: 'A radio button in the radio column instead of a checkbox.' },
    disabled: { type: 'boolean', required: false, description: 'Disables the control.' },
    onSelect: { type: 'function', required: false, description: 'Called with the next checked value when the control is pressed.' },
    accessibilityLabel: { type: 'string', required: false, description: 'Names the control. Default `Select row`.' },
    testID: { type: 'string', required: false, description: 'Test identifier forwarded to the control.' }
  }),
  kinds: Object.freeze([]),
  variants: Object.freeze([]),
  tokens: Object.freeze([
    'control.data_table_checkbox_column',
    'control.data_table_radio_column',
    'control.data_table_checkbox_padding_start',
    'control.data_table_checkbox_padding_end',
    'control.data_table_checkbox_padding_inline_expand',
    'control.data_table_checkbox_padding_block',
    'control.data_table_checkbox_padding_top_xl',
    'control.data_table_radio_padding_top_xl',
    'control.data_table_checkbox_label_height',
    'control.data_table_checkbox_box_top',
    'size.size_xsmall',
    'border.width_01',
    'spacing.spacing_01',
    'color.data_table_border',
    'color.data_table_container',
    'color.data_table_row_container_hover',
    'color.data_table_row_container_selected',
    'color.data_table_row_border_selected',
    'color.data_table_row_border_selected_hover',
    'color.data_table_row_border_selected_first',
    'color.data_table_zebra_container',
    'color.data_table_expand_border'
  ]),
  colors: Object.freeze([])
});
