// Info: Upstream mount for the BottomToolbar probe (Plan 0162 U12): the mobile upstream's toolbar
// (`components/BottomToolbar/index.tsx`) through react-native-web. Icon items with one disabled, text items, and
// one item at each alignment.

const STATIC = { $interactions: [] };

export default Object.freeze({
  bodyWidth: 375,
  states: Object.freeze({
    'icons': { items: [{ text: 'Add', icon: 'add' }, { text: 'Edit', icon: 'edit' }, { text: 'Share', icon: 'share' }, { text: 'Download', icon: 'download', disabled: true }] },
    'text': Object.assign({ items: [{ text: 'Cancel', alignItem: 'left' }, { text: 'Save', alignItem: 'right' }] }, STATIC),
    'aligned': Object.assign({ items: [{ text: 'Back', alignItem: 'left' }, { text: 'Add', icon: 'add', alignItem: 'center' }, { text: 'Next', alignItem: 'right' }] }, STATIC)
  }),
  target: '[role="button"]',
  interactions: Object.freeze(['pressed']),
  parts: Object.freeze({
    root: Object.freeze({ selector: '[role="toolbar"]' }),
    items: Object.freeze({ selector: '[role="toolbar"] > div', all: true }),
    buttons: Object.freeze({ selector: '[role="button"]', all: true, optional: true }),
    glyphs: Object.freeze({ selector: '[role="button"] svg', all: true, optional: true }),
    links: Object.freeze({ selector: '[role="link"]', all: true, optional: true }),
    linkLabels: Object.freeze({ selector: '[role="link"] [dir="auto"]', all: true, optional: true })
  }),
  mount: function (React, upstream, props) {
    return React.createElement(upstream.native.BottomToolbar, {
      items: props.items.map(function (item) {
        return Object.assign({}, item, { icon: item.icon === undefined ? undefined : upstream.native.icon(item.icon), onPress: function () {} });
      })
    });
  },
  cells: Object.freeze([
    { part: 'root', prop: 'height', cell: 'control.bottom_toolbar_height' },
    { part: 'root', prop: 'backgroundColor', cell: 'color.bottom_toolbar_container' },
    { part: 'root', prop: 'borderTopWidth', cell: 'border.width_01' },
    { part: 'root', prop: 'borderTopColor', cell: 'color.bottom_toolbar_border' },
    { part: 'items', index: 0, prop: 'width', cell: 'control.bottom_toolbar_item_size', state: 'icons' },
    { part: 'buttons', index: 0, prop: 'height', cell: 'control.bottom_toolbar_item_size', state: 'icons', read: true },
    { part: 'glyphs', index: 0, prop: 'width', cell: 'control.bottom_toolbar_icon_size', state: 'icons' },
    { part: 'glyphs', index: 0, prop: 'color', cell: 'color.bottom_toolbar_icon', state: 'icons' },
    { part: 'glyphs', index: 3, prop: 'color', cell: 'color.bottom_toolbar_icon_disabled', state: 'icons' },
    { part: 'buttons', index: 0, prop: 'backgroundColor', cell: 'color.bottom_toolbar_item_active', state: 'icons', interaction: 'pressed' },
    { part: 'links', index: 0, prop: 'paddingTop', cell: 'control.bottom_toolbar_link_padding', state: 'text' },
    { part: 'links', index: 0, prop: 'paddingLeft', cell: 'control.bottom_toolbar_link_padding', state: 'text' },
    { part: 'linkLabels', index: 0, prop: 'type', cell: 'type.bottom_toolbar_link', state: 'text' },
    { part: 'linkLabels', index: 0, prop: 'color', cell: 'color.bottom_toolbar_link', state: 'text' },
    { part: 'items', index: 0, prop: 'marginRight', cell: 'control.bottom_toolbar_item_size', state: 'aligned', read: true }
  ])
});
