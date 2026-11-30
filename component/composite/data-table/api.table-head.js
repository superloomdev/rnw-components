// Info: TableHead public API, as data. The docs generator and the
// accessibility tests read this; the component implements exactly this and
// nothing more.

export default Object.freeze({
  name: 'TableHead',
  props: Object.freeze({
    columns: { type: 'array', required: false, description: 'The labels of one head row drawn before the children.' },
    expandable: { type: 'boolean', required: false, description: 'With `columns`: an expand column first.' },
    selection: { type: 'string', required: false, description: 'With `columns`: the selection column\'s head after the expand column, a TableSelectAll for `checkbox`, a blank TableHeader for `radio`.' },
    selectAll: { type: 'object', required: false, description: 'The TableSelectAll\'s `{ checked, indeterminate }`.' },
    children: { type: 'node', required: false, description: 'The head\'s rows (TableRow).' },
    testID: { type: 'string', required: false, description: 'Test identifier forwarded to the row group.' }
  }),
  kinds: Object.freeze([]),
  variants: Object.freeze([]),
  tokens: Object.freeze([
    'color.data_table_head_container'
  ]),
  colors: Object.freeze([])
});
