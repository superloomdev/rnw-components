// Info: NavigationList measurement reference. The mobile upstream's list
// (`NavigationList/index.tsx`) through react-native-web, from the same
// items.

export default Object.freeze({
  kind: 'parse-rn',
  interactions: Object.freeze([]),
  body: Object.freeze({ width: 375 }),
  mount: function (React, upstream, props) {

    // Return the upstream list with the same rows
    return React.createElement(upstream.NavigationList, { items: props.items });
  },
  parts: Object.freeze({
    list: Object.freeze({ upstream: ':scope > div', ours: '[data-part="list"]', measure: 'box', compare: ['x', 'y', 'width', 'height'] }),
    items: Object.freeze({ upstream: ':scope > div > div', all: true, ours: '[data-part="item"]', measure: 'box', compare: ['x', 'y', 'width', 'height', 'backgroundColor', 'borderBottomColor', 'borderBottomWidth'] }),
    texts: Object.freeze({ upstream: ':scope > div [role="button"] [dir="auto"]', all: true, ours: '[data-part="pressable"] [dir="auto"]', measure: 'text' })
  })
});
