// Info: DataTable public API, as data. The docs generator and the
// accessibility tests read this; the component implements exactly this and
// nothing more.

export default Object.freeze({
  name: 'DataTable',
  props: Object.freeze({
    headers: { type: 'array', required: false, description: 'The columns `{ key, header }`: a head cell per entry, labelled `header`.' },
    rows: { type: 'array', required: false, description: 'The rows `{ id, <key>: value }`: a body row per entry, a cell per column read by its `key`.' },
    size: { type: 'string', required: false, description: 'The row size: `xs`, `sm`, `md`, `lg` (the default) or `xl`.' },
    isSortable: { type: 'boolean', required: false, description: 'Every head cell sorts the rows by its column when pressed.' },
    sortKey: { type: 'string', required: false, description: 'The `key` of the column the rows are first sorted by.' },
    sortDirection: { type: 'string', required: false, description: 'The first sort\'s direction: `ASC`, `DESC` or `NONE`.' },
    onSort: { type: 'function', required: false, description: 'Called with `{ key, direction }` when a press sorts the rows.' },
    useZebraStyles: { type: 'boolean', required: false, description: 'Every second body row in the zebra fill.' },
    title: { type: 'string', required: false, description: 'The container\'s heading.' },
    description: { type: 'string', required: false, description: 'The container\'s description under its heading.' },
    accessibilityLabel: { type: 'string', required: false, description: 'The table\'s label; the title by default.' },
    children: { type: 'node', required: false, description: 'Content before the table, as upstream\'s container holds its toolbar before its table: a TableToolbar.' },
    testID: { type: 'string', required: false, description: 'Test identifier forwarded to the container.' }
  }),
  kinds: Object.freeze([]),
  variants: Object.freeze([]),
  tokens: Object.freeze([]),
  colors: Object.freeze([])
});
