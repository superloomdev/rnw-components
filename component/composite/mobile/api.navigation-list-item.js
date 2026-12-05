// Info: NavigationListItem public API, as data. The docs generator and the
// accessibility tests read this; the component implements exactly this and
// nothing more.

export default Object.freeze({
  name: 'NavigationListItem',
  props: Object.freeze({
    text: { type: 'string', required: true, description: 'The item text; it names the item.' },
    subText: { type: 'string', required: false, description: 'A second line under the text.' },
    reverseSubText: { type: 'boolean', required: false, description: 'Draws the second line above the text, cut to one line, and moves the item\'s glyphs and controls down to the text.' },
    textBreakMode: { type: 'string', required: false, description: '`head`, `middle` or `tail` cut the text to one line there; absent wraps it.' },
    leftIcon: { type: 'string', required: false, description: 'A semantic icon name drawn before the text.' },
    rightIcon: { type: 'string', required: false, description: 'A semantic icon name drawn at the end.' },
    rightText: { type: 'string', required: false, description: 'A short value drawn at the end, before the end glyph.' },
    hasChevron: { type: 'boolean', required: false, description: 'Draws the chevron that leads to another screen, last.' },
    unreadBadge: { type: 'boolean', required: false, description: 'Draws the unread dot before the text.' },
    disabled: { type: 'boolean', required: false, description: 'Disables the item: its text and glyphs in the disabled color, no press.' },
    selectableType: { type: 'string', required: false, description: '`checkbox` or `radio`: a selection control in its own seat.' },
    selectableSide: { type: 'string', required: false, description: '`left` (default) or `right`: where the selection control sits.' },
    selected: { type: 'boolean', required: false, description: 'Whether the selection control is checked.' },
    onSelectableRowChange: { type: 'function', required: false, description: 'Called with `(value, id)` when the selection changes, by the control or by a press on an item that has no `onPress`.' },
    id: { type: 'string', required: false, description: 'An identifier passed back to the callbacks.' },
    onPress: { type: 'function', required: false, description: 'Called with `(event, id)` when the item is pressed; an item with it shows its pressed fill.' },
    onLongPress: { type: 'function', required: false, description: 'Called with `(event, id)` on a long press.' },
    testID: { type: 'string', required: false, description: 'Test identifier forwarded to the item.' }
  }),
  composition: Object.freeze({
    lastItem: { type: 'boolean', required: false, description: 'Composition prop: the last item of a NavigationList draws no rule under it.' }
  }),
  kinds: Object.freeze([]),
  variants: Object.freeze([]),
  tokens: Object.freeze([
    'color.navigation_list_item_container', 'color.navigation_list_item_border', 'color.navigation_list_item_container_active',
    'color.navigation_list_item_label', 'color.navigation_list_item_label_disabled', 'color.navigation_list_item_subtext',
    'color.navigation_list_item_badge', 'color.navigation_list_item_icon', 'color.focus',
    'type.navigation_list_item_label', 'type.navigation_list_item_subtext'
  ]),
  colors: Object.freeze([])
});
