// Info: NavigationListItem measurement reference. The mobile upstream's
// item (`NavigationListItem/index.tsx`) through react-native-web, from the
// same props, each glyph the upstream icon set's asset for its semantic
// name.

export default Object.freeze({
  kind: 'parse-rn',
  interactions: Object.freeze(['pressed']),
  body: Object.freeze({ width: 375 }),
  mount: function (React, upstream, props) {

    // Return the upstream row with its icons
    return React.createElement(upstream.NavigationListItem, Object.assign({}, props, {
      leftIcon: typeof props.leftIcon === 'string' ? upstream.icon(props.leftIcon) : undefined,
      rightIcon: typeof props.rightIcon === 'string' ? upstream.icon(props.rightIcon) : undefined
    }));
  },
  target: Object.freeze({ upstream: ':scope > div > [role="button"]', ours: '[data-part="pressable"]' }),
  parts: Object.freeze({
    item: Object.freeze({ upstream: ':scope > div', ours: '[data-part="item"]', measure: 'box', compare: ['x', 'y', 'width', 'height', 'backgroundColor', 'borderBottomColor', 'borderBottomWidth'] }),
    pressable: Object.freeze({ upstream: ':scope > div > [role="button"]', ours: '[data-part="pressable"]', measure: 'box' }),
    texts: Object.freeze({ upstream: ':scope > div > [role="button"] [dir="auto"]', all: true, ours: '[data-part="pressable"] [dir="auto"]', measure: 'text' }),
    glyphs: Object.freeze({ upstream: ':scope > div > [role="button"] svg path', all: true, ours: '[data-part="pressable"] svg path', measure: 'box', optional: true }),
    badge: Object.freeze({ upstream: ':scope > div > [role="button"] > div > div:empty', ours: '[data-part="badge"]', measure: 'box', optional: true }),
    selection: Object.freeze({ upstream: ':scope > div > div:not([role="button"])', ours: '[data-part="selection"]', measure: 'box', optional: true, compare: ['x', 'y', 'width', 'height'] })
  })
});
