// Info: ActionSheet public API, as data. The docs generator and the
// accessibility tests read this; the component implements exactly this and
// nothing more.

export default Object.freeze({
  name: 'ActionSheet',
  props: Object.freeze({
    title: { type: 'string', required: true, description: 'The sheet\'s title.' },
    body: { type: 'string', required: false, description: 'A line under the title.' },
    items: { type: 'array', required: true, description: 'The options: `{ text, onPress, danger, divider, hidden, icon }` each; `icon` a semantic icon name drawn at the end; the item at `cancelButtonIndex` is the cancel option.' },
    cancelButtonIndex: { type: 'number', required: true, description: 'The index, among the shown items, of the cancel option: drawn last, called by a press outside the sheet or Escape.' },
    open: { type: 'boolean', required: true, description: 'Whether the sheet shows.' },
    fullBleed: { type: 'boolean', required: false, description: 'Draws the sheet to the layer\'s edges, with no inset.' },
    testID: { type: 'string', required: false, description: 'Test identifier forwarded to the sheet.' }
  }),
  kinds: Object.freeze([]),
  variants: Object.freeze([]),
  tokens: Object.freeze([
    'color.action_sheet_scrim', 'color.action_sheet_container', 'color.action_sheet_border', 'color.action_sheet_title',
    'color.action_sheet_body', 'color.action_sheet_option', 'color.action_sheet_option_active', 'color.action_sheet_option_danger',
    'color.action_sheet_option_danger_label', 'color.action_sheet_divider', 'color.action_sheet_icon',
    'color.action_sheet_cancel_container', 'color.action_sheet_cancel_container_active', 'color.action_sheet_cancel_label',
    'color.focus', 'type.action_sheet_title', 'type.action_sheet_body', 'type.action_sheet_option',
    'anatomy.action_sheet_widget'
  ]),
  colors: Object.freeze([])
});
