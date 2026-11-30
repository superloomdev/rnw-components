// Info: TableToolbar public API, as data. The docs generator and the
// accessibility tests read this; the component implements exactly this and
// nothing more.

export default Object.freeze({
  name: 'TableToolbar',
  props: Object.freeze({
    size: { type: 'string', required: false, description: 'One of `xs`, `sm`, `lg`: the toolbar\'s height and its parts\' size. Default `lg`.' },
    batch: { type: 'object', required: false, description: 'Data: the props of a TableBatchActions drawn before the children.' },
    content: { type: 'object', required: false, description: 'Data: the props of a TableToolbarContent drawn after the children.' },
    children: { type: 'node', required: false, description: 'The batch bar and the content (TableBatchActions, TableToolbarContent).' },
    accessibilityLabel: { type: 'string', required: false, description: 'Names the toolbar\'s group. Default `data table toolbar`.' },
    testID: { type: 'string', required: false, description: 'Test identifier forwarded to the toolbar.' }
  }),
  kinds: Object.freeze([]),
  variants: Object.freeze([]),
  tokens: Object.freeze([
    'size.size_xsmall',
    'size.size_small',
    'size.size_large',
    'color.data_table_toolbar_container'
  ]),
  colors: Object.freeze([])
});
