// Info: TableToolbarMenu public API, as data. The docs generator and the
// accessibility tests read this; the component implements exactly this and
// nothing more.

export default Object.freeze({
  name: 'TableToolbarMenu',
  props: Object.freeze({
    actions: { type: 'array', required: false, description: 'Data: option labels after the TableToolbarAction children.' },
    children: { type: 'node', required: false, description: 'The options (TableToolbarAction).' },
    iconDescription: { type: 'string', required: false, description: 'Names the trigger. Default `Settings`.' },
    open: { type: 'boolean', required: false, description: 'The panel shows from the start.' },
    size: { type: 'string', required: false, description: 'One of `xs`, `sm`, `lg`: the panel\'s rows. Default the toolbar\'s given size, else `md`; the trigger is the toolbar\'s square.' },
    testID: { type: 'string', required: false, description: 'Test identifier forwarded to the menu.' }
  }),
  kinds: Object.freeze([]),
  variants: Object.freeze([]),
  tokens: Object.freeze([
    'size.size_xsmall',
    'size.size_small',
    'size.size_large',
    'color.data_table_toolbar_icon',
    'color.data_table_toolbar_action_hover',
    'color.data_table_toolbar_action_open',
    'color.data_table_toolbar_menu_container'
  ]),
  colors: Object.freeze([])
});
