// Info: Table public API, as data. The docs generator and the
// accessibility tests read this; the component implements exactly this and
// nothing more.

export default Object.freeze({
  name: 'Table',
  props: Object.freeze({
    columns: { type: 'array', required: false, description: 'The head\'s labels, drawn as one TableHead row before the children.' },
    rows: { type: 'array', required: false, description: 'The body\'s rows `{ id, cells, isSelected, isExpanded, expansion }`, drawn as one TableBody after the children.' },
    expandable: { type: 'boolean', required: false, description: 'With `columns`: an expand column first in the head row.' },
    selection: { type: 'string', required: false, description: '`checkbox` or `radio`: a selection column after the expand column, its control checked as each row is selected (`isSelected`).' },
    selectAll: { type: 'object', required: false, description: 'With `selection` `checkbox` and rows as children: the head checkbox\'s `{ checked, indeterminate }`. Default: read from `rows`.' },
    size: { type: 'string', required: false, description: 'The row size: `xs`, `sm`, `md`, `lg` (the default) or `xl`.' },
    useZebraStyles: { type: 'boolean', required: false, description: 'Every second body row in the zebra fill.' },
    isSortable: { type: 'boolean', required: false, description: 'Every head cell is a sort button.' },
    accessibilityLabel: { type: 'string', required: false, description: 'The table\'s label.' },
    children: { type: 'node', required: false, description: 'The table\'s members: a TableHead, a TableBody.' },
    testID: { type: 'string', required: false, description: 'Test identifier forwarded to the table.' }
  }),
  kinds: Object.freeze([]),
  variants: Object.freeze([]),
  tokens: Object.freeze([]),
  colors: Object.freeze([])
});
