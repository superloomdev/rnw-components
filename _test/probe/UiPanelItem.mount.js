// Info: Upstream mount for the UiPanelItem probe (Plan 0162 U12): the mobile upstream's panel item
// (`components/UiPanelItem/index.tsx`) through react-native-web, drawn on its own. A plain item, one with children
// closed and open (a child with a start glyph and one without), start and end glyphs, and disabled.

const CHILDREN = [{ text: 'Account', leftIcon: 'user' }, { text: 'Privacy' }];
const STATIC = { $interactions: [] };

export default Object.freeze({
  bodyWidth: 327,
  states: Object.freeze({
    'default': { text: 'Home' },
    'children': Object.assign({ text: 'Settings', children: CHILDREN }, STATIC),
    'open': Object.assign({ text: 'Settings', children: CHILDREN, openOnLoad: true }, STATIC),
    'icons': Object.assign({ text: 'Home', leftIcon: 'home', rightIcon: 'favorite' }, STATIC),
    'disabled': Object.assign({ text: 'Home', leftIcon: 'home', disabled: true }, STATIC)
  }),
  target: '[role="button"]',
  interactions: Object.freeze(['pressed']),
  parts: Object.freeze({
    rows: Object.freeze({ selector: '[role="button"]', all: true }),
    labels: Object.freeze({ selector: '[role="button"] > [dir="auto"]', all: true }),
    seats: Object.freeze({ selector: '[role="button"] > div:has(> svg)', all: true, optional: true }),
    glyphs: Object.freeze({ selector: '[role="button"] > div > svg', all: true, optional: true }),
    indicator: Object.freeze({ selector: '[role="button"] > div:empty', optional: true })
  }),
  mount: function (React, upstream, props) {
    const icon = function (name) {
      return name === undefined ? undefined : upstream.native.icon(name);
    };
    return React.createElement(upstream.native.UiPanelItem, {
      text: props.text,
      disabled: props.disabled,
      openOnLoad: props.openOnLoad,
      leftIcon: icon(props.leftIcon),
      rightIcon: icon(props.rightIcon),
      onPress: function () {},
      children: props.children === undefined ? undefined : props.children.map(function (child) {
        return Object.assign({}, child, { leftIcon: icon(child.leftIcon), onPress: function () {} });
      })
    });
  },
  cells: Object.freeze([
    { part: 'rows', index: 0, prop: 'height', cell: 'control.ui_panel_item_min_height' },
    { part: 'rows', index: 0, prop: 'backgroundColor', cell: 'color.ui_panel_item_container_active', interaction: 'pressed' },
    { part: 'labels', index: 0, prop: 'type', cell: 'type.ui_panel_item_label' },
    { part: 'labels', index: 0, prop: 'color', cell: 'color.ui_panel_item_label' },
    { part: 'labels', index: 0, prop: 'paddingLeft', cell: 'control.ui_panel_item_padding_inline' },
    { part: 'labels', index: 0, prop: 'paddingTop', cell: 'control.ui_panel_item_padding_block' },
    { part: 'seats', index: 0, prop: 'paddingTop', cell: 'control.ui_panel_item_icon_padding', state: 'icons' },
    { part: 'glyphs', index: 0, prop: 'width', cell: 'control.ui_panel_item_icon_size', state: 'icons' },
    { part: 'glyphs', index: 0, prop: 'color', cell: 'color.ui_panel_item_label', state: 'icons' },
    { part: 'rows', index: 0, prop: 'backgroundColor', cell: 'color.ui_panel_item_container_open', state: 'open' },
    { part: 'indicator', prop: 'width', cell: 'control.ui_panel_item_indicator_width', state: 'open' },
    { part: 'indicator', prop: 'backgroundColor', cell: 'color.ui_panel_item_indicator', state: 'open' },
    { part: 'rows', index: 1, prop: 'paddingLeft', cell: 'control.ui_panel_item_nested_padding_icon', state: 'open' },
    { part: 'rows', index: 2, prop: 'paddingLeft', cell: 'control.ui_panel_item_nested_padding', state: 'open' },
    { part: 'labels', index: 2, prop: 'type', cell: 'type.ui_panel_item_nested_label', state: 'open' },
    { part: 'labels', index: 0, prop: 'color', cell: 'color.ui_panel_item_label_disabled', state: 'disabled' }
  ])
});
