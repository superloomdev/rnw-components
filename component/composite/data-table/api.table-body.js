// Info: TableBody public API, as data. The docs generator and the
// accessibility tests read this; the component implements exactly this and
// nothing more.

export default Object.freeze({
  name: 'TableBody',
  props: Object.freeze({
    rows: { type: 'array', required: false, description: 'The rows `{ id, cells, isSelected, isExpanded, expansion }` drawn before the children: a TableRow, or with `isExpanded` a TableExpandRow and the TableExpandedRow of its `expansion` text.' },
    selection: { type: 'string', required: false, description: '`checkbox` or `radio`: each data row starts with a TableSelectRow, checked as the row is selected.' },
    children: { type: 'node', required: false, description: 'The body\'s rows: TableRow, TableExpandRow, TableExpandedRow.' },
    testID: { type: 'string', required: false, description: 'Test identifier forwarded to the row group.' }
  }),
  kinds: Object.freeze([]),
  variants: Object.freeze([]),
  tokens: Object.freeze([
    'color.data_table_container'
  ]),
  colors: Object.freeze([])
});
