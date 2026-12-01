// Info: BottomToolbarPrimaryAction public API, as data. The docs generator
// and the accessibility tests read this; the component implements exactly
// this and nothing more.

export default Object.freeze({
  name: 'BottomToolbarPrimaryAction',
  props: Object.freeze({
    text: { type: 'string', required: true, description: 'The primary action\'s accessible name.' },
    icon: { type: 'string', required: true, description: 'The primary action\'s semantic icon name.' },
    position: { type: 'string', required: false, description: '`center` (default), `left` or `right`: where the raised action sits; `left` draws only the end items, `right` only the start items.' },
    disabled: { type: 'boolean', required: false, description: 'Disables the primary action.' },
    onPress: { type: 'function', required: false, description: 'Called when the primary action is pressed.' },
    onLongPress: { type: 'function', required: false, description: 'Called on a long press of the primary action.' },
    leftItems: { type: 'array', required: false, description: 'The actions before it, kept at the start: BottomToolbar items without `alignItem`.' },
    rightItems: { type: 'array', required: false, description: 'The actions after it, kept at the end.' },
    testID: { type: 'string', required: false, description: 'Test identifier forwarded to the toolbar.' }
  }),
  kinds: Object.freeze([]),
  variants: Object.freeze([]),
  tokens: Object.freeze([
    'color.bottom_toolbar_container', 'color.bottom_toolbar_border', 'color.bottom_toolbar_icon', 'color.bottom_toolbar_icon_disabled',
    'color.bottom_toolbar_item_active', 'color.bottom_toolbar_link', 'color.text_disabled',
    'color.bottom_toolbar_primary_action_container', 'color.bottom_toolbar_primary_action_container_active',
    'color.bottom_toolbar_primary_action_container_disabled', 'color.bottom_toolbar_primary_action_icon',
    'color.bottom_toolbar_primary_action_icon_disabled', 'color.focus', 'type.bottom_toolbar_link'
  ]),
  colors: Object.freeze([])
});
