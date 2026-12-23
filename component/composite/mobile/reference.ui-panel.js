// Info: UiPanel measurement reference. The mobile upstream's panel
// (`UiPanel/index.tsx`) through react-native-web in a 375 x 560 stage, its
// modal drawn in place by the page's `react-native` shim and given zero
// safe-area insets; ours renders hosted in the same cell. Each item's
// nested `items` are the upstream's `children`, each glyph its asset.

export default Object.freeze({
  kind: 'parse-rn',
  interactions: Object.freeze([]),
  body: Object.freeze({ width: 375, height: 560, stage: true }),
  oursHosted: true,
  mount: function (React, upstream, props) {

    // Build the upstream items
    const items = props.items.map(function (item) {
      // Give the item its icon and its children
      const own = Object.assign({}, item, { leftIcon: typeof item.leftIcon === 'string' ? upstream.icon(item.leftIcon) : undefined, children: item.items });
      delete own.items;

      // Return the item without our own list
      return own;
    });

    // Return the upstream panel in a frame that holds its layer
    return React.createElement('div', { style: { height: 560, position: 'relative', transform: 'scale(1)', width: 375 } },
      React.createElement(upstream.SafeAreaProvider, { initialMetrics: upstream.SAFE_AREA, style: { height: '100%' } },
        React.createElement(upstream.UiPanel, { open: props.open, onClose: props.onClose, items: items })));
  },
  parts: Object.freeze({
    band: Object.freeze({ upstream: '[data-testid="upstream-modal"] [role="button"]:not([role="menu"] *)', ours: '[data-part="band"]', measure: 'box', compare: ['x', 'y', 'width', 'height'] }),
    scrim: Object.freeze({ upstream: '[data-testid="upstream-modal"] [role="button"]:not([role="menu"] *) ~ [role="button"]:not([role="menu"] *)', ours: '[data-part="scrim"]', measure: 'box', compare: ['x', 'y', 'width', 'height', 'backgroundColor'] }),
    panel: Object.freeze({ upstream: '[role="menu"]', ours: '[data-part="panel"]', measure: 'box', compare: ['x', 'y', 'width', 'height', 'backgroundColor', 'borderTopColor', 'borderTopWidth'] }),
    items: Object.freeze({ upstream: '[role="menu"] [role="button"]', all: true, ours: '[data-part="panel"] [role="button"]', measure: 'box' }),
    labels: Object.freeze({ upstream: '[role="menu"] [role="button"] > [dir="auto"]', all: true, ours: '[data-part="panel"] [role="button"] > [dir="auto"]', measure: 'text' })
  })
});
