// Info: TableExpandedRow public API, as data. The docs generator and the
// accessibility tests read this; the component implements exactly this and
// nothing more.

export default Object.freeze({
  name: 'TableExpandedRow',
  props: Object.freeze({
    children: { type: 'node', required: false, description: 'The child row\'s content: a text, or elements.' },
    colSpan: { type: 'number', required: false, description: 'The columns it spans (it always spans the table).' },
    place: { type: 'object', required: false, description: 'Composition prop: its parent row\'s state `{ expanded, selected, rowKey }` (TableBody passes it).' },
    testID: { type: 'string', required: false, description: 'Test identifier forwarded to the row.' }
  }),
  kinds: Object.freeze([]),
  variants: Object.freeze([]),
  tokens: Object.freeze([
    'control.data_table_cell_padding_block_xs',
    'control.data_table_cell_padding_top_sm',
    'control.data_table_cell_padding_bottom_sm',
    'control.data_table_cell_padding_block_xl',
    'control.data_table_head_padding_block_xs',
    'control.data_table_head_padding_block_sm',
    'control.data_table_head_padding_block_xl',
    'control.data_table_expanded_padding_bottom',
    'control.data_table_cell_padding_inline',
    'control.data_table_expanded_padding_start',
    'control.data_table_expanded_padding_start_selection',
    'control.data_table_expanded_padding_top',
    'border.width_01',
    'color.data_table_expand_border',
    'color.data_table_row_container_hover',
    'color.data_table_row_border_selected',
    'color.data_table_cell_label',
    'color.data_table_cell_label_hover',
    'type.data_table_cell'
  ]),
  colors: Object.freeze([])
});
