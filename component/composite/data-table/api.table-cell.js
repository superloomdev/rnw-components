// Info: TableCell public API, as data. The docs generator and the
// accessibility tests read this; the component implements exactly this and
// nothing more.

export default Object.freeze({
  name: 'TableCell',
  props: Object.freeze({
    children: { type: 'node', required: false, description: 'The cell\'s content: a text, measured for its column, or elements.' },
    colSpan: { type: 'number', required: false, description: 'Spans the table\'s columns.' },
    testID: { type: 'string', required: false, description: 'Test identifier forwarded to the cell.' }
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
    'control.data_table_cell_padding_inline',
    'control.data_table_expand_padding_start',
    'border.width_01',
    'color.data_table_cell_label',
    'color.data_table_cell_label_hover',
    'type.data_table_cell'
  ]),
  colors: Object.freeze([])
});
