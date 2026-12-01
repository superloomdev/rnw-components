// Info: TableExpandRow public API, as data. The docs generator and the
// accessibility tests read this; the component implements exactly this and
// nothing more.

export default Object.freeze({
  name: 'TableExpandRow',
  props: Object.freeze({
    isExpanded: { type: 'boolean', required: false, description: 'The row is expanded: its child row draws and the chevron points up.' },
    onExpand: { type: 'function', required: false, description: 'Called when the expand button is pressed.' },
    accessibilityLabel: { type: 'string', required: false, description: 'The expand button\'s label.' },
    isSelected: { type: 'boolean', required: false, description: 'The selected fill and rules.' },
    cells: { type: 'array', required: false, description: 'The texts of the cells drawn after the children.' },
    children: { type: 'node', required: false, description: 'The row\'s cells after the expand cell (TableCell).' },
    place: { type: 'object', required: false, description: 'Composition prop: the row\'s place in its body `{ first, index, last, rowKey }` (TableBody passes it).' },
    testID: { type: 'string', required: false, description: 'Test identifier forwarded to the row.' }
  }),
  kinds: Object.freeze([]),
  variants: Object.freeze([]),
  tokens: Object.freeze([
    'size.size_xsmall',
    'size.size_small',
    'size.size_medium',
    'size.size_large',
    'size.size_xlarge',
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
    'color.focus',
    'color.data_table_row_container_hover',
    'color.data_table_row_container_selected',
    'color.data_table_row_border_selected',
    'color.data_table_row_border_selected_hover',
    'color.data_table_row_border_selected_first',
    'color.data_table_zebra_container',
    'color.data_table_container',
    'color.data_table_border',
    'color.data_table_expand_border',
    'border.width_01'
  ]),
  colors: Object.freeze([])
});
