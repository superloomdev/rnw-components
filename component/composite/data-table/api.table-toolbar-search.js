// Info: TableToolbarSearch public API, as data. The docs generator and the
// accessibility tests read this; the component implements exactly this and
// nothing more.

export default Object.freeze({
  name: 'TableToolbarSearch',
  props: Object.freeze({
    persistent: { type: 'boolean', required: false, description: 'Always open across the free width; otherwise the search opens from its magnifier.' },
    defaultExpanded: { type: 'boolean', required: false, description: 'The expandable search is open from the start.' },
    onExpand: { type: 'function', required: false, description: 'Called with the next open state when the expandable search opens or closes.' },
    label: { type: 'string', required: false, description: 'Names the field. Default `Filter table`.' },
    placeholder: { type: 'string', required: false, description: 'The empty field\'s hint. Default `Filter table`.' },
    defaultValue: { type: 'string', required: false, description: 'The field\'s first text.' },
    onChangeText: { type: 'function', required: false, description: 'Called with the next text on every change.' },
    onClear: { type: 'function', required: false, description: 'Called when the field is cleared.' },
    testID: { type: 'string', required: false, description: 'Test identifier forwarded to the field or the magnifier.' }
  }),
  kinds: Object.freeze([]),
  variants: Object.freeze([]),
  tokens: Object.freeze([
    'size.size_xsmall',
    'size.size_small',
    'size.size_large',
    'size.icon_01',
    'border.width_02',
    'color.field_leading_icon',
    'color.data_table_search_container_hover',
    'color.focus'
  ]),
  colors: Object.freeze([])
});
