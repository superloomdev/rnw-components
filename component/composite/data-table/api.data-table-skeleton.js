// Info: DataTableSkeleton public API, as data. The docs generator and the
// accessibility tests read this; the component implements exactly this and
// nothing more.

export default Object.freeze({
  name: 'DataTableSkeleton',
  props: Object.freeze({
    headers: { type: 'array', required: false, description: 'The head\'s labels `{ header }`; bars when absent.' },
    rowCount: { type: 'number', required: false, description: 'The body rows, 5 by default.' },
    columnCount: { type: 'number', required: false, description: 'The columns, 5 by default.' },
    zebra: { type: 'boolean', required: false, description: 'Every second row in the zebra fill.' },
    showHeader: { type: 'boolean', required: false, description: 'The header\'s title and description bars (the default).' },
    showToolbar: { type: 'boolean', required: false, description: 'The toolbar with its button bar (the default).' },
    size: { type: 'string', required: false, description: 'The row size: `xs`, `sm`, `md`, `lg` (the default) or `xl`.' },
    testID: { type: 'string', required: false, description: 'Test identifier forwarded to the container.' }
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
    'color.skeleton_container',
    'size.size_xsmall',
    'size.size_small',
    'size.size_medium',
    'size.size_large',
    'size.size_xlarge',
    'control.data_table_skeleton_bar_height',
    'control.data_table_skeleton_bar_width',
    'control.button_skeleton_width',
    'control.data_table_skeleton_description_gap',
    'control.data_table_skeleton_description_width',
    'control.data_table_header_padding_bottom',
    'control.data_table_header_padding_inline',
    'control.data_table_header_padding_top',
    'control.data_table_cell_padding_inline',
    'control.data_table_container_padding_top',
    'border.width_01',
    'control.data_table_skeleton_title_height',
    'control.data_table_skeleton_title_width',
    'color.data_table_header_container',
    'color.data_table_toolbar_container',
    'color.data_table_head_container',
    'color.data_table_head_label',
    'color.data_table_skeleton_head_bar',
    'color.data_table_border',
    'color.data_table_zebra_container',
    'color.data_table_container',
    'type.data_table_head'
  ]),
  colors: Object.freeze([])
});
