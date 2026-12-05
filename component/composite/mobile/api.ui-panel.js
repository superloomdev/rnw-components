// Info: UiPanel public API, as data. The docs generator and the
// accessibility tests read this; the component implements exactly this and
// nothing more.

export default Object.freeze({
  name: 'UiPanel',
  props: Object.freeze({
    open: { type: 'boolean', required: true, description: 'Whether the panel shows.' },
    onClose: { type: 'function', required: true, description: 'Called when the band above the panel or the scrim beside it is pressed, or Escape.' },
    items: { type: 'array', required: true, description: 'The items, each the props of one UiPanelItem; `hidden` items are left out.' },
    onCloseText: { type: 'string', required: false, description: 'The accessible name of the closing band and scrim. Default `Close`.' },
    closeOnNoChildrenPress: { type: 'boolean', required: false, description: 'Closes the panel when an item without nested items, or a nested item, is pressed.' },
    testID: { type: 'string', required: false, description: 'Test identifier forwarded to the panel.' }
  }),
  kinds: Object.freeze([]),
  variants: Object.freeze([]),
  tokens: Object.freeze(['color.ui_panel_scrim', 'color.ui_panel_container', 'color.ui_panel_border', 'motion.ui_panel_fade']),
  colors: Object.freeze([])
});
