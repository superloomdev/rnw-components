// Info: Upstream mount for the BottomNavigationBar probe (Plan 0162 U12): the mobile upstream's bar
// (`@carbon/react-native` `components/BottomNavigationBar/index.tsx`) through react-native-web. Five tabs with one
// active and one disabled, three tabs, and a label too long for its tab.

const FIVE = Object.freeze([
  { text: 'Home', icon: 'home', active: true },
  { text: 'Search', icon: 'search' },
  { text: 'Alerts', icon: 'notification' },
  { text: 'Profile', icon: 'user' },
  { text: 'Settings', icon: 'settings', disabled: true }
]);
const THREE = Object.freeze([
  { text: 'Home', icon: 'home', active: true },
  { text: 'Search', icon: 'search' },
  { text: 'Profile', icon: 'user' }
]);
const LONG = Object.freeze([
  { text: 'Home', icon: 'home', active: true },
  { text: 'Notifications and messages', icon: 'notification' },
  { text: 'Profile', icon: 'user' }
]);

export default Object.freeze({
  bodyWidth: 320,
  states: Object.freeze({
    'default': { items: FIVE },
    'three': { items: THREE },
    'longLabel': { items: LONG }
  }),
  target: '[role="tab"]',
  interactions: Object.freeze(['pressed']),
  parts: Object.freeze({
    root: Object.freeze({ selector: '[role="tablist"]' }),
    tabs: Object.freeze({ selector: '[role="tab"]', all: true }),
    glyphs: Object.freeze({ selector: '[role="tab"] svg', all: true }),
    labels: Object.freeze({ selector: '[role="tab"] > [dir="auto"]', all: true })
  }),
  mount: function (React, upstream, props) {
    return React.createElement(upstream.native.BottomNavigationBar, {
      items: props.items.map(function (item) {
        return Object.assign({}, item, { icon: upstream.native.icon(item.icon), onPress: function () {} });
      })
    });
  },
  cells: Object.freeze([
    { part: 'root', prop: 'height', cell: 'control.bottom_navigation_bar_height' },
    { part: 'root', prop: 'backgroundColor', cell: 'color.bottom_navigation_bar_container' },
    { part: 'root', prop: 'borderTopWidth', cell: 'border.width_01' },
    { part: 'root', prop: 'borderTopColor', cell: 'color.bottom_navigation_bar_border' },
    { part: 'tabs', index: 0, prop: 'borderTopWidth', cell: 'control.bottom_navigation_bar_indicator_width' },
    { part: 'tabs', index: 0, prop: 'borderTopColor', cell: 'color.bottom_navigation_bar_indicator' },
    { part: 'tabs', index: 1, prop: 'borderTopColor', cell: 'color.bottom_navigation_bar_container' },
    { part: 'tabs', index: 0, prop: 'paddingTop', cell: 'control.bottom_navigation_bar_padding_top' },
    { part: 'tabs', index: 0, prop: 'paddingLeft', cell: 'control.bottom_navigation_bar_padding_inline' },
    { part: 'tabs', index: 0, prop: 'backgroundColor', cell: 'color.bottom_navigation_bar_container_active', interaction: 'pressed' },
    { part: 'glyphs', index: 0, prop: 'width', cell: 'control.bottom_navigation_bar_icon_size' },
    { part: 'labels', index: 1, prop: 'type', cell: 'type.bottom_navigation_bar_label' },
    { part: 'labels', index: 0, prop: 'type', cell: 'type.bottom_navigation_bar_label_active' },
    { part: 'labels', index: 1, prop: 'color', cell: 'color.bottom_navigation_bar_label' },
    { part: 'labels', index: 0, prop: 'color', cell: 'color.bottom_navigation_bar_label_active' },
    { part: 'labels', index: 4, prop: 'color', cell: 'color.bottom_navigation_bar_label_disabled' }
  ])
});
