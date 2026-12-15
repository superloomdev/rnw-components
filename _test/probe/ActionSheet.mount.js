// Info: Upstream mount for the ActionSheet probe (Plan 0162 U12): the mobile upstream's drawn sheet
// (`components/ActionSheet/index.tsx`, `forceCustomActionSheet`) through react-native-web, its modal drawn in place
// by the page's `react-native` (`harness/react-native-upstream-shim.js`). Each state draws in its own layer: 320 x 560
// unless the state names one. A title alone with every option kind, a title and a body, more options than half the
// layer, a 600 layer (the 480 cap), and a full-bleed sheet.

const OPTIONS = [
  { text: 'Share', icon: 'share' },
  { text: 'Download', icon: 'download', divider: true },
  { text: 'Rename' },
  { text: 'Delete', danger: true },
  { text: 'Cancel' }
];
const MANY = ['One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve'].map(function (text) {
  return { text: text };
}).concat([{ text: 'Cancel' }]);
const SHEET = 'div:has(> [aria-label="Cancel"] > [dir="auto"])';
const STATIC = { $interactions: [] };

export default Object.freeze({
  bodyWidth: 600,
  bodyHeight: 560,
  stage: true,
  states: Object.freeze({
    'default': { title: 'Choose an action', items: OPTIONS, cancelButtonIndex: 4 },
    'body': Object.assign({ title: 'Choose an action', body: 'The file stays in the folder.', items: OPTIONS, cancelButtonIndex: 4 }, STATIC),
    'many': Object.assign({ title: 'Choose an action', items: MANY, cancelButtonIndex: 12 }, STATIC),
    'wide': Object.assign({ title: 'Choose an action', items: OPTIONS, cancelButtonIndex: 4, layer: 600 }, STATIC),
    'fullBleed': Object.assign({ title: 'Choose an action', items: OPTIONS, cancelButtonIndex: 4, fullBleed: true }, STATIC)
  }),
  target: '[aria-label="Share"]',
  interactions: Object.freeze(['pressed']),
  parts: Object.freeze({
    layer: Object.freeze({ selector: '[data-testid="upstream-modal"]' }),
    scrim: Object.freeze({ selector: '[data-testid="upstream-modal"] > div:first-child' }),
    sheet: Object.freeze({ selector: SHEET }),
    textArea: Object.freeze({ selector: SHEET + ' > div:first-child' }),
    texts: Object.freeze({ selector: SHEET + ' > div:first-child > [dir="auto"]', all: true }),
    optionsWrapper: Object.freeze({ selector: SHEET + ' > div:nth-child(2)' }),
    options: Object.freeze({ selector: SHEET + ' > div:nth-child(2) [aria-label]', all: true }),
    optionLabels: Object.freeze({ selector: SHEET + ' > div:nth-child(2) [aria-label] > [dir="auto"]', all: true }),
    optionGlyphs: Object.freeze({ selector: SHEET + ' > div:nth-child(2) [aria-label] svg', all: true, optional: true }),
    cancel: Object.freeze({ selector: SHEET + ' > [aria-label="Cancel"]' }),
    cancelLabel: Object.freeze({ selector: SHEET + ' > [aria-label="Cancel"] > [dir="auto"]' })
  }),
  mount: function (React, upstream, props) {
    const sheet = React.createElement(upstream.native.ActionSheet, {
      title: props.title,
      body: props.body,
      cancelButtonIndex: props.cancelButtonIndex,
      forceCustomActionSheet: true,
      fullBleed: props.fullBleed,
      open: true,
      items: props.items.map(function (item) {
        return Object.assign({}, item, { icon: item.icon === undefined ? undefined : { icon: upstream.native.icon(item.icon) }, onPress: function () {} });
      })
    });
    return React.createElement('div', { style: { height: 560, position: 'relative', transform: 'scale(1)', width: props.layer || 320 } },
      React.createElement(upstream.native.SafeAreaProvider, { initialMetrics: upstream.native.SAFE_AREA, style: { height: '100%' } }, sheet));
  },
  cells: Object.freeze([
    { part: 'scrim', prop: 'backgroundColor', cell: 'color.action_sheet_scrim' },
    { part: 'sheet', prop: 'backgroundColor', cell: 'color.action_sheet_container' },
    { part: 'sheet', prop: 'width', cell: 'control.action_sheet_inset', read: true },
    { part: 'sheet', prop: 'width', cell: 'control.action_sheet_max_width', state: 'wide' },
    { part: 'sheet', prop: 'width', cell: 'control.action_sheet_inset', state: 'fullBleed', read: true },
    { part: 'textArea', prop: 'paddingTop', cell: 'control.action_sheet_padding_top' },
    { part: 'textArea', prop: 'paddingLeft', cell: 'control.action_sheet_padding_inline' },
    { part: 'textArea', prop: 'paddingBottom', cell: 'control.action_sheet_padding_bottom', read: true },
    { part: 'textArea', prop: 'borderBottomWidth', cell: 'border.width_01' },
    { part: 'textArea', prop: 'borderBottomColor', cell: 'color.action_sheet_border' },
    { part: 'texts', index: 0, prop: 'type', cell: 'type.action_sheet_title' },
    { part: 'texts', index: 0, prop: 'color', cell: 'color.action_sheet_title' },
    { part: 'texts', index: 0, prop: 'marginBottom', cell: 'control.action_sheet_text_gap' },
    { part: 'texts', index: 1, prop: 'type', cell: 'type.action_sheet_body', state: 'body' },
    { part: 'texts', index: 1, prop: 'color', cell: 'color.action_sheet_body', state: 'body' },
    { part: 'texts', index: 1, prop: 'marginBottom', cell: 'control.action_sheet_text_gap', state: 'body' },
    { part: 'options', index: 0, prop: 'paddingTop', cell: 'control.action_sheet_option_padding_block' },
    { part: 'options', index: 0, prop: 'paddingLeft', cell: 'control.action_sheet_padding_inline' },
    { part: 'options', index: 0, prop: 'paddingRight', cell: 'control.action_sheet_option_padding_block' },
    { part: 'options', index: 0, prop: 'backgroundColor', cell: 'color.action_sheet_option_active', interaction: 'pressed' },
    { part: 'options', index: 1, prop: 'borderBottomWidth', cell: 'border.width_01' },
    { part: 'options', index: 1, prop: 'borderBottomColor', cell: 'color.action_sheet_divider' },
    { part: 'options', index: 3, prop: 'backgroundColor', cell: 'color.action_sheet_option_danger' },
    { part: 'optionLabels', index: 0, prop: 'type', cell: 'type.action_sheet_option' },
    { part: 'optionLabels', index: 0, prop: 'color', cell: 'color.action_sheet_option' },
    { part: 'optionLabels', index: 3, prop: 'color', cell: 'color.action_sheet_option_danger_label' },
    { part: 'optionGlyphs', index: 0, prop: 'width', cell: 'control.action_sheet_icon_size' },
    { part: 'optionGlyphs', index: 0, prop: 'color', cell: 'color.action_sheet_icon' },
    { part: 'optionsWrapper', prop: 'height', cell: 'control.action_sheet_options_ratio', state: 'many', read: true },
    { part: 'cancel', prop: 'backgroundColor', cell: 'color.action_sheet_cancel_container' },
    { part: 'cancel', prop: 'paddingTop', cell: 'control.action_sheet_option_padding_block' },
    { part: 'cancelLabel', prop: 'color', cell: 'color.action_sheet_cancel_label' },
    { part: 'cancelLabel', prop: 'type', cell: 'type.action_sheet_option' }
  ])
});
