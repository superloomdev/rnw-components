// Info: TableRow public API, as data. The docs generator and the
// accessibility tests read this; the component implements exactly this and
// nothing more.

export default Object.freeze({
  name: 'TableRow',
  props: Object.freeze({
    cells: { type: 'array', required: false, description: 'The texts of the cells drawn after the children (head cells in the head).' },
    isSelected: { type: 'boolean', required: false, description: 'The selected fill and rules.' },
    expandable: { type: 'boolean', required: false, description: 'In the head: the expand column\'s TableExpandHeader before the children.' },
    children: { type: 'node', required: false, description: 'The row\'s cells: TableCell, or TableHeader in the head.' },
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
    'color.data_table_row_container_hover',
    'color.data_table_row_container_selected',
    'color.data_table_row_border_selected',
    'color.data_table_row_border_selected_hover',
    'color.data_table_row_border_selected_first',
    'color.data_table_zebra_container',
    'color.data_table_container',
    'color.data_table_border',
    'color.data_table_expand_border'
  ]),
  colors: Object.freeze([])
});
