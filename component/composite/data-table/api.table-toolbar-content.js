// Info: TableToolbarContent public API, as data. The docs generator and the
// accessibility tests read this; the component implements exactly this and
// nothing more.

export default Object.freeze({
  name: 'TableToolbarContent',
  props: Object.freeze({
    search: { type: 'string', required: false, description: 'Data: `persistent` or `expandable`, a TableToolbarSearch before the children.' },
    searchExpanded: { type: 'boolean', required: false, description: 'Data: the expandable search is open from the start.' },
    menu: { type: 'array', required: false, description: 'Data: the option labels of a TableToolbarMenu after the children.' },
    menuOpen: { type: 'boolean', required: false, description: 'Data: the menu\'s panel shows from the start.' },
    button: { type: 'string', required: false, description: 'Data: the label of a primary Button at the toolbar\'s size, last.' },
    children: { type: 'node', required: false, description: 'The toolbar\'s parts (TableToolbarSearch, TableToolbarMenu, a Button).' },
    testID: { type: 'string', required: false, description: 'Test identifier forwarded to the content.' }
  }),
  kinds: Object.freeze([]),
  variants: Object.freeze([]),
  tokens: Object.freeze([
    'size.size_xsmall',
    'size.size_small',
    'size.size_large'
  ]),
  colors: Object.freeze([])
});
