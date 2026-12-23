// Info: BottomToolbar measurement reference. The mobile upstream's toolbar
// (`BottomToolbar/index.tsx`) through react-native-web, from the same items,
// each glyph the upstream icon set's asset for its semantic name.

export default Object.freeze({
  kind: 'parse-rn',
  interactions: Object.freeze(['pressed']),
  body: Object.freeze({ width: 375 }),
  mount: function (React, upstream, props) {

    // Return the upstream toolbar with its items
    return React.createElement(upstream.BottomToolbar, {
      items: props.items.map(function (item) {
        // Return the entry with its icon, when it names one
        return Object.assign({}, item, { icon: typeof item.icon === 'string' ? upstream.icon(item.icon) : undefined });
      })
    });
  },
  target: Object.freeze({ upstream: '[role="toolbar"] [role="button"], [role="toolbar"] [role="link"]', ours: '[data-part="glyphButton"], [data-part="textAction"]' }),
  parts: Object.freeze({
    toolbar: Object.freeze({ upstream: '[role="toolbar"]', ours: '[role="toolbar"]', measure: 'box', compare: ['x', 'y', 'width', 'height', 'backgroundColor', 'borderTopColor', 'borderTopWidth'] }),
    items: Object.freeze({ upstream: '[role="toolbar"] > div', all: true, ours: '[role="toolbar"] > [data-part="item"]', measure: 'box', compare: ['x', 'y', 'width', 'height'] }),
    buttons: Object.freeze({ upstream: '[role="toolbar"] [role="button"]', all: true, ours: '[data-part="glyphButton"]', measure: 'box', optional: true, compare: ['x', 'y', 'width', 'height', 'backgroundColor'] }),
    glyphs: Object.freeze({ upstream: '[role="toolbar"] [role="button"] svg path', all: true, ours: '[data-part="glyphButton"] svg path', measure: 'box', optional: true }),
    labels: Object.freeze({ upstream: '[role="toolbar"] [role="link"] [dir="auto"]', all: true, ours: '[data-part="textAction"] [dir="auto"]', measure: 'text', optional: true })
  })
});
