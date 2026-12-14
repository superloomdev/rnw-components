// Info: Upstream mount for the NavigationListItem probe (Plan 0162 U12): the mobile upstream's list item
// (`components/NavigationListItem/index.tsx`) through react-native-web, drawn on its own. A plain pressable item, a
// subtitle under and above the text, an unread badge, the end text, glyph and chevron, a start glyph, a checkbox at
// the start, a radio at the end, and disabled.

const STATIC = { $interactions: [] };

export default Object.freeze({
  bodyWidth: 375,
  states: Object.freeze({
    'default': { text: 'Notifications' },
    'subText': Object.assign({ text: 'Notifications', subText: 'Sound and badges' }, STATIC),
    'reverseSubText': Object.assign({ text: 'Notifications', subText: 'Settings', reverseSubText: true, rightIcon: 'favorite', hasChevron: true }, STATIC),
    'unread': Object.assign({ text: 'Notifications', unreadBadge: true }, STATIC),
    'end': Object.assign({ text: 'Notifications', rightText: 'On', rightIcon: 'favorite', hasChevron: true }, STATIC),
    'leftIcon': Object.assign({ text: 'Notifications', leftIcon: 'notification' }, STATIC),
    'checkbox': Object.assign({ text: 'Notifications', selectableType: 'checkbox', id: 'one' }, STATIC),
    'radio': Object.assign({ text: 'Notifications', selectableType: 'radio', selectableSide: 'right', id: 'two' }, STATIC),
    'disabled': Object.assign({ text: 'Notifications', subText: 'Sound and badges', leftIcon: 'notification', disabled: true }, STATIC)
  }),
  target: '[role="button"]',
  interactions: Object.freeze(['pressed']),
  parts: Object.freeze({
    root: Object.freeze({ selector: ':scope > div' }),
    pressable: Object.freeze({ selector: '[role="button"]' }),
    blocks: Object.freeze({ selector: '[role="button"] > div:has(> [dir="auto"])', all: true }),
    texts: Object.freeze({ selector: '[role="button"] [dir="auto"]', all: true }),
    badge: Object.freeze({ selector: '[role="button"] > div > div:empty', optional: true }),
    seats: Object.freeze({ selector: '[role="button"] > div:has(> svg)', all: true, optional: true }),
    glyphs: Object.freeze({ selector: '[role="button"] > div > svg', all: true, optional: true }),
    selection: Object.freeze({ selector: ':scope > div > div:not([role="button"])', optional: true })
  }),
  mount: function (React, upstream, props) {
    return React.createElement(upstream.native.NavigationListItem, Object.assign({}, props, {
      leftIcon: props.leftIcon === undefined ? undefined : upstream.native.icon(props.leftIcon),
      rightIcon: props.rightIcon === undefined ? undefined : upstream.native.icon(props.rightIcon),
      onPress: props.selectableType === undefined ? function () {} : undefined,
      onSelectableRowChange: function () {}
    }));
  },
  cells: Object.freeze([
    { part: 'root', prop: 'backgroundColor', cell: 'color.navigation_list_item_container' },
    { part: 'root', prop: 'borderBottomWidth', cell: 'border.width_01' },
    { part: 'root', prop: 'borderBottomColor', cell: 'color.navigation_list_item_border' },
    { part: 'root', prop: 'height', cell: 'control.navigation_list_item_min_height', read: true },
    { part: 'pressable', prop: 'paddingRight', cell: 'control.navigation_list_item_padding_end' },
    { part: 'pressable', prop: 'backgroundColor', cell: 'color.navigation_list_item_container_active', interaction: 'pressed' },
    { part: 'blocks', index: 0, prop: 'paddingTop', cell: 'control.navigation_list_item_padding_block' },
    { part: 'blocks', index: 0, prop: 'paddingLeft', cell: 'control.navigation_list_item_padding_start' },
    { part: 'texts', index: 0, prop: 'type', cell: 'type.navigation_list_item_label' },
    { part: 'texts', index: 0, prop: 'color', cell: 'color.navigation_list_item_label' },
    { part: 'texts', index: 1, prop: 'type', cell: 'type.navigation_list_item_subtext', state: 'subText' },
    { part: 'texts', index: 1, prop: 'color', cell: 'color.navigation_list_item_subtext', state: 'subText' },
    { part: 'seats', index: 0, prop: 'paddingTop', cell: 'control.navigation_list_item_seat_top_reverse', state: 'reverseSubText' },
    { part: 'blocks', index: 0, prop: 'paddingLeft', cell: 'control.navigation_list_item_padding_start_unread', state: 'unread' },
    { part: 'badge', prop: 'width', cell: 'control.navigation_list_item_badge_size', state: 'unread' },
    { part: 'badge', prop: 'backgroundColor', cell: 'color.navigation_list_item_badge', state: 'unread' },
    { part: 'badge', prop: 'cssLeft', cell: 'control.navigation_list_item_badge_start', state: 'unread', read: true },
    { part: 'badge', prop: 'cssTop', cell: 'control.navigation_list_item_badge_top', state: 'unread', read: true },
    { part: 'blocks', index: 1, prop: 'paddingLeft', cell: 'control.navigation_list_item_end_gap', state: 'end' },
    { part: 'texts', index: 1, prop: 'color', cell: 'color.navigation_list_item_subtext', state: 'end' },
    { part: 'seats', index: 0, prop: 'paddingLeft', cell: 'control.navigation_list_item_end_gap', state: 'end' },
    { part: 'glyphs', index: 0, prop: 'width', cell: 'control.navigation_list_item_icon_size', state: 'end' },
    { part: 'glyphs', index: 0, prop: 'color', cell: 'color.navigation_list_item_icon', state: 'end' },
    { part: 'seats', index: 0, prop: 'width', cell: 'control.navigation_list_item_seat_size', state: 'leftIcon' },
    { part: 'seats', index: 0, prop: 'paddingLeft', cell: 'control.navigation_list_item_icon_padding', state: 'leftIcon' },
    { part: 'seats', index: 0, prop: 'paddingTop', cell: 'control.navigation_list_item_icon_padding', state: 'leftIcon' },
    { part: 'selection', prop: 'width', cell: 'control.navigation_list_item_seat_size', state: 'checkbox' },
    { part: 'texts', index: 0, prop: 'color', cell: 'color.navigation_list_item_label_disabled', state: 'disabled' },
    { part: 'texts', index: 1, prop: 'color', cell: 'color.navigation_list_item_label_disabled', state: 'disabled' }
  ])
});
