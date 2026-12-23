// Info: BottomNavigationBar measurement reference. The mobile upstream's bar
// (`BottomNavigationBar/index.tsx`) through react-native-web, from the same
// items, each glyph the upstream icon set's asset for its semantic name.

export default Object.freeze({
  kind: 'parse-rn',
  interactions: Object.freeze(['pressed']),
  body: Object.freeze({ width: 320 }),
  mount: function (React, upstream, props) {

    // Return the upstream bar with its tabs
    return React.createElement(upstream.BottomNavigationBar, {
      items: props.items.map(function (item) {
        // Return the entry with its upstream icon
        return Object.assign({}, item, { icon: upstream.icon(item.icon) });
      })
    });
  },
  target: Object.freeze({ upstream: '[role="tab"]', ours: '[role="tab"]' }),
  parts: Object.freeze({
    bar: Object.freeze({ upstream: '[role="tablist"]', ours: '[role="tablist"]', measure: 'box', compare: ['x', 'y', 'width', 'height', 'backgroundColor', 'borderTopColor', 'borderTopWidth'] }),
    tabs: Object.freeze({ upstream: '[role="tab"]', all: true, ours: '[role="tab"]', measure: 'box' }),
    glyphs: Object.freeze({ upstream: '[role="tab"] svg path', all: true, ours: '[role="tab"] svg path', measure: 'box' }),
    labels: Object.freeze({ upstream: '[role="tab"] > [dir="auto"]', all: true, ours: '[role="tab"] [dir="auto"]', measure: 'text' })
  })
});
