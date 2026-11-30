// Info: TableContainer public API, as data. The docs generator and the
// accessibility tests read this; the component implements exactly this and
// nothing more.

export default Object.freeze({
  name: 'TableContainer',
  props: Object.freeze({
    title: { type: 'string', required: false, description: 'The heading of the container\'s header.' },
    description: { type: 'string', required: false, description: 'The description under the heading.' },
    children: { type: 'node', required: false, description: 'The container\'s content: a toolbar, a Table.' },
    testID: { type: 'string', required: false, description: 'Test identifier forwarded to the container.' }
  }),
  kinds: Object.freeze([]),
  variants: Object.freeze([]),
  tokens: Object.freeze([
    'breakpoint.lg',
    'breakpoint.md',
    'control.data_table_description_max_width',
    'control.data_table_description_max_width_md',
    'control.data_table_header_padding_bottom',
    'control.data_table_header_padding_inline',
    'control.data_table_header_padding_top',
    'control.data_table_container_padding_top',
    'color.data_table_header_container',
    'color.data_table_title',
    'color.data_table_description',
    'type.data_table_title',
    'type.data_table_description'
  ]),
  colors: Object.freeze([])
});
