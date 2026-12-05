// Info: BottomNavigationBar public API, as data. The docs generator and the
// accessibility tests read this; the component implements exactly this and
// nothing more.

export default Object.freeze({
  name: 'BottomNavigationBar',
  props: Object.freeze({
    items: { type: 'array', required: true, description: 'The destinations, three to five: `{ text, icon, active, disabled, onPress, onLongPress, testID }` each; `icon` a semantic icon name, `active` the current one.' },
    testID: { type: 'string', required: false, description: 'Test identifier forwarded to the bar.' }
  }),
  kinds: Object.freeze([]),
  variants: Object.freeze([]),
  tokens: Object.freeze([
    'color.bottom_navigation_bar_container', 'color.bottom_navigation_bar_border', 'color.bottom_navigation_bar_indicator',
    'color.bottom_navigation_bar_container_active', 'color.bottom_navigation_bar_label', 'color.bottom_navigation_bar_label_active',
    'color.bottom_navigation_bar_label_disabled', 'color.focus',
    'type.bottom_navigation_bar_label', 'type.bottom_navigation_bar_label_active'
  ]),
  colors: Object.freeze([])
});
