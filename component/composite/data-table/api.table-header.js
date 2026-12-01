// Info: TableHeader public API, as data. The docs generator and the
// accessibility tests read this; the component implements exactly this and
// nothing more.

export default Object.freeze({
  name: 'TableHeader',
  props: Object.freeze({
    children: { type: 'node', required: false, description: 'The label: a text, measured for its column, or elements.' },
    isSortable: { type: 'boolean', required: false, description: 'A sort button; the table\'s `isSortable` by default, `false` keeps a plain cell.' },
    isSortHeader: { type: 'boolean', required: false, description: 'The column the rows are sorted by.' },
    sortDirection: { type: 'string', required: false, description: 'The sort\'s direction while `isSortHeader`: `ASC`, `DESC` or `NONE`.' },
    onPress: { type: 'function', required: false, description: 'Called when the sort button is pressed.' },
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
    'border.width_02',
    'control.data_table_sort_icon_gap',
    'control.data_table_sort_icon_size',
    'control.data_table_sort_icon_top_xl',
    'control.data_table_cell_padding_inline',
    'control.data_table_expand_padding_start',
    'color.data_table_head_label',
    'color.data_table_head_container',
    'color.data_table_sort_container_hover',
    'color.data_table_sort_container_active',
    'color.data_table_sort_icon',
    'color.focus',
    'type.data_table_head'
  ]),
  colors: Object.freeze([])
});
