// Info: BottomToolbar public API, as data. The docs generator and the
// accessibility tests read this; the component implements exactly this and
// nothing more.

export default Object.freeze({
  name: 'BottomToolbar',
  props: Object.freeze({
    items: { type: 'array', required: true, description: 'The actions: `{ text, icon, disabled, alignItem, onPress, onLongPress, testID }` each; with `icon` (a semantic icon name) a glyph button named by `text`, without it a text action; `alignItem` `left`, `right` or `center` (default).' },
    testID: { type: 'string', required: false, description: 'Test identifier forwarded to the toolbar.' }
  }),
  kinds: Object.freeze([]),
  variants: Object.freeze([]),
  tokens: Object.freeze([
    'color.bottom_toolbar_container', 'color.bottom_toolbar_border', 'color.bottom_toolbar_icon', 'color.bottom_toolbar_icon_disabled',
    'color.bottom_toolbar_item_active', 'color.bottom_toolbar_link', 'color.text_disabled', 'color.focus', 'type.bottom_toolbar_link'
  ]),
  colors: Object.freeze([])
});
