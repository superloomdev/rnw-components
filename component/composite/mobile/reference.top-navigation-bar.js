// Info: TopNavigationBar measurement reference. The mobile upstream's bar
// (`TopNavigationBar/index.tsx`) through react-native-web, from the same
// props: each glyph the upstream icon set's asset for its semantic name,
// the content under the bar the upstream's own text.

export default Object.freeze({
  kind: 'parse-rn',
  interactions: Object.freeze(['pressed']),
  body: Object.freeze({ width: 375 }),
  mount: function (React, upstream, props) {

    // Give each entry its upstream icon
    const items = function (list) {

      // Return the entries, or none
      return Array.isArray(list) ? list.map(function (item) {
        // Return the entry with its icon
        return Object.assign({}, item, { icon: upstream.icon(item.icon) });
      }) : undefined;
    };

    // Return the upstream bar with its items
    return React.createElement(upstream.TopNavigationBar, {
      title: props.title,
      subTitle: props.subTitle,
      headerMode: props.headerMode,
      leftItems: items(props.leftItems),
      rightItems: items(props.rightItems),
      leftLink: props.leftLink,
      rightLink: props.rightLink,
      additionalHeaderContent: typeof props.children === 'string' ? React.createElement(upstream.Text, { text: props.children }) : undefined
    });
  },
  target: Object.freeze({ upstream: '[role="toolbar"] > div:first-child [role="button"], [role="toolbar"] > div:first-child [role="link"]', ours: '[data-part="headerRow"] [data-part="glyphButton"], [data-part="headerRow"] [data-part="textAction"]' }),
  parts: Object.freeze({
    bar: Object.freeze({ upstream: '[role="toolbar"]', ours: '[role="toolbar"]', measure: 'box', compare: ['x', 'y', 'width', 'height', 'backgroundColor', 'borderBottomColor', 'borderBottomWidth'] }),
    row: Object.freeze({ upstream: '[role="toolbar"] > div:first-child', ours: '[data-part="headerRow"]', measure: 'box', compare: ['x', 'y', 'width', 'height'] }),
    startSeat: Object.freeze({ upstream: '[role="toolbar"] > div:first-child > div:nth-child(1)', ours: '[data-part="startSeat"]', measure: 'box', compare: ['x', 'y', 'width', 'height'] }),
    endSeat: Object.freeze({ upstream: '[role="toolbar"] > div:first-child > div:nth-child(3)', ours: '[data-part="endSeat"]', measure: 'box', compare: ['x', 'y', 'width', 'height'] }),
    titles: Object.freeze({ upstream: '[role="toolbar"] > div:first-child > div:nth-child(2) [dir="auto"]', all: true, ours: '[data-part="titleArea"] [dir="auto"]', measure: 'text', optional: true }),
    buttons: Object.freeze({ upstream: '[role="toolbar"] [role="button"]', all: true, ours: '[data-part="glyphButton"]', measure: 'box', optional: true, compare: ['x', 'y', 'width', 'height', 'backgroundColor'] }),
    itemSeats: Object.freeze({ upstream: '[role="toolbar"] > div:first-child > div > div > div:has(> [role="button"])', all: true, ours: '[data-part="itemSeat"]', measure: 'box', optional: true, compare: ['x', 'y', 'width', 'height', 'backgroundColor'] }),
    links: Object.freeze({ upstream: '[role="toolbar"] [role="link"] [dir="auto"]', all: true, ours: '[data-part="textAction"] [dir="auto"]', measure: 'text', optional: true }),
    page: Object.freeze({ upstream: '[role="toolbar"] > div:nth-child(2) [dir="auto"]', all: true, ours: '[data-part="page"] [dir="auto"]', measure: 'text', optional: true }),
    content: Object.freeze({ upstream: '[role="toolbar"] > div:nth-child(3) [dir="auto"]', ours: '[data-part="content"] [dir="auto"]', measure: 'text', optional: true })
  })
});
