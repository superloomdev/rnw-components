// Info: UiPanelItem public API, as data. The docs generator and the
// accessibility tests read this; the component implements exactly this and
// nothing more.

export default Object.freeze({
  name: 'UiPanelItem',
  props: Object.freeze({
    text: { type: 'string', required: true, description: 'The item text; it names the item.' },
    textBreakMode: { type: 'string', required: false, description: '`head`, `middle` or `tail` cut the text to one line there; absent wraps it.' },
    leftIcon: { type: 'string', required: false, description: 'A semantic icon name drawn before the text.' },
    rightIcon: { type: 'string', required: false, description: 'A semantic icon name drawn after the text.' },
    items: { type: 'array', required: false, description: 'Nested items the item opens and closes: `{ text, textBreakMode, leftIcon, rightIcon, onPress, onLongPress, hidden, disabled, testID }` each.' },
    openOnLoad: { type: 'boolean', required: false, description: 'Opens the nested items when the item mounts.' },
    onPress: { type: 'function', required: false, description: 'Called when the item is pressed (it also opens or closes its nested items).' },
    onLongPress: { type: 'function', required: false, description: 'Called on a long press.' },
    disabled: { type: 'boolean', required: false, description: 'Disables the item: its text and glyphs in the disabled color, no press.' },
    testID: { type: 'string', required: false, description: 'Test identifier forwarded to the item.' }
  }),
  composition: Object.freeze({
    noChildrenPressCallback: { type: 'function', required: false, description: 'Composition prop: called when an item without nested items, or a nested item, is pressed (the panel closes).' }
  }),
  kinds: Object.freeze([]),
  variants: Object.freeze([]),
  tokens: Object.freeze([
    'color.ui_panel_item_label', 'color.ui_panel_item_label_disabled', 'color.ui_panel_item_container_active',
    'color.ui_panel_item_container_open', 'color.ui_panel_item_indicator', 'color.focus',
    'type.ui_panel_item_label', 'type.ui_panel_item_nested_label'
  ]),
  colors: Object.freeze([])
});
