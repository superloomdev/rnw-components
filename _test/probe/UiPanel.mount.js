// Info: Upstream mount for the UiPanel probe (Plan 0162 U12): the mobile upstream's panel
// (`components/UiPanel/index.tsx`) through react-native-web, its modal drawn in place by the page's `react-native`
// (`harness/react-native-upstream-shim.js`) in a 375 x 560 layer: three shown items and one hidden.

const ITEMS = [
  { text: 'Home', leftIcon: 'home' },
  { text: 'Settings', leftIcon: 'settings', children: [{ text: 'Account' }, { text: 'Privacy' }] },
  { text: 'Archive', hidden: true },
  { text: 'Profile', leftIcon: 'user' }
];
const CLOSERS = '[data-testid="upstream-modal"] [role="button"]:not([role="menu"] *)';

export default Object.freeze({
  bodyWidth: 375,
  bodyHeight: 560,
  stage: true,
  states: Object.freeze({
    'default': { items: ITEMS }
  }),
  target: null,
  interactions: Object.freeze([]),
  parts: Object.freeze({
    layer: Object.freeze({ selector: '[data-testid="upstream-modal"]' }),
    closers: Object.freeze({ selector: CLOSERS, all: true }),
    panel: Object.freeze({ selector: '[role="menu"]' }),
    items: Object.freeze({ selector: '[role="menu"] [role="button"]', all: true })
  }),
  mount: function (React, upstream, props) {
    const icon = function (name) {
      return name === undefined ? undefined : upstream.native.icon(name);
    };
    return React.createElement('div', { style: { height: 560, position: 'relative', transform: 'scale(1)', width: 375 } },
      React.createElement(upstream.native.SafeAreaProvider, { initialMetrics: upstream.native.SAFE_AREA, style: { height: '100%' } }, React.createElement(upstream.native.UiPanel, {
        open: true,
        onClose: function () {},
        items: props.items.map(function (item) {
          return Object.assign({}, item, { leftIcon: icon(item.leftIcon) });
        })
      })));
  },
  cells: Object.freeze([
    { part: 'closers', index: 0, prop: 'height', cell: 'control.ui_panel_top_inset' },
    { part: 'closers', index: 1, prop: 'backgroundColor', cell: 'color.ui_panel_scrim' },
    { part: 'closers', index: 1, prop: 'cssTop', cell: 'control.ui_panel_top_inset', read: true },
    { part: 'panel', prop: 'backgroundColor', cell: 'color.ui_panel_container' },
    { part: 'panel', prop: 'borderTopWidth', cell: 'border.width_01' },
    { part: 'panel', prop: 'borderTopColor', cell: 'color.ui_panel_border' },
    { part: 'panel', prop: 'marginRight', cell: 'control.ui_panel_end_inset' },
    { part: 'items', index: 0, prop: 'height', cell: 'control.ui_panel_item_min_height' }
  ])
});
