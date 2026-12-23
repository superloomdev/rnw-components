// Info: BottomToolbarPrimaryAction measurement reference. The mobile
// upstream's toolbar with its raised action
// (`BottomToolbarPrimaryAction/index.tsx`) through react-native-web, from
// the same props, each glyph the upstream icon set's asset for its semantic
// name, 32 below the top of the body as ours is, so the action raised above
// the bar stays inside it.

export default Object.freeze({
  kind: 'parse-rn',
  interactions: Object.freeze(['pressed']),
  body: Object.freeze({ width: 375, height: 120 }),
  mount: function (React, upstream, props) {

    // Give each entry its upstream icon
    const items = function (list) {

      // Return the entries, or none
      return Array.isArray(list) ? list.map(function (item) {
        // Return the entry with its icon, when it names one
        return Object.assign({}, item, { icon: typeof item.icon === 'string' ? upstream.icon(item.icon) : undefined });
      }) : undefined;
    };

    // Return the upstream toolbar with room for its raised action
    return React.createElement('div', { style: { paddingTop: 32 } }, React.createElement(upstream.BottomToolbarPrimaryAction, Object.assign({}, props, {
      icon: upstream.icon(props.icon),
      leftItems: items(props.leftItems),
      rightItems: items(props.rightItems)
    })));
  },
  target: Object.freeze({ upstream: '[role="toolbar"] > [role="button"]', ours: '[data-part="action"]' }),
  parts: Object.freeze({
    toolbar: Object.freeze({ upstream: '[role="toolbar"]', ours: '[role="toolbar"]', measure: 'box', compare: ['x', 'y', 'width', 'height', 'backgroundColor', 'borderTopColor', 'borderTopWidth'] }),
    action: Object.freeze({ upstream: '[role="toolbar"] > [role="button"]', ours: '[data-part="action"]', measure: 'box' }),
    actionGlyph: Object.freeze({ upstream: '[role="toolbar"] > [role="button"] svg path', all: true, ours: '[data-part="action"] svg path', measure: 'box' }),
    buttons: Object.freeze({ upstream: '[role="toolbar"] > div [role="button"]', all: true, ours: '[data-part="glyphButton"]', measure: 'box', optional: true, compare: ['x', 'y', 'width', 'height', 'backgroundColor'] })
  })
});
