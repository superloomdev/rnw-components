// Info: TopNavigationBar public API, as data. The docs generator and the
// accessibility tests read this; the component implements exactly this and
// nothing more.

export default Object.freeze({
  name: 'TopNavigationBar',
  props: Object.freeze({
    title: { type: 'string', required: true, description: 'The screen\'s title.' },
    subTitle: { type: 'string', required: false, description: 'A second line under the title.' },
    headerMode: { type: 'boolean', required: false, description: 'Draws the title as the page\'s large heading under the bar instead of in its middle.' },
    leftLink: { type: 'object', required: false, description: 'A text action at the start: `{ text, onPress, onLongPress, disabled }`; it replaces `leftItems`.' },
    rightLink: { type: 'object', required: false, description: 'A text action at the end; it replaces `rightItems`.' },
    leftItems: { type: 'array', required: false, description: 'Glyph actions at the start: `{ text, icon, active, disabled, onPress, onLongPress, testID }` each; `text` names the glyph.' },
    rightItems: { type: 'array', required: false, description: 'Glyph actions at the end.' },
    children: { type: 'node', required: false, description: 'Content under the bar (a string is drawn as text).' },
    testID: { type: 'string', required: false, description: 'Test identifier forwarded to the bar.' }
  }),
  kinds: Object.freeze([]),
  variants: Object.freeze([]),
  tokens: Object.freeze([
    'color.top_navigation_bar_container', 'color.top_navigation_bar_border', 'color.top_navigation_bar_title',
    'color.top_navigation_bar_subtitle', 'color.top_navigation_bar_item_active', 'color.top_navigation_bar_link',
    'color.top_navigation_bar_icon', 'color.top_navigation_bar_icon_disabled', 'color.bottom_toolbar_item_active',
    'color.text_disabled', 'color.focus',
    'type.top_navigation_bar_title', 'type.top_navigation_bar_subtitle', 'type.top_navigation_bar_page_title',
    'type.top_navigation_bar_link'
  ]),
  colors: Object.freeze([])
});
