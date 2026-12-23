// Info: HeaderGlobalBar measurement reference. Upstream draws a
// `div.cds--header__global` taking the header's remaining room with the
// actions at its end, inside the staged Header the sample's wrapper names.

export default Object.freeze({
  kind: 'render-web',
  interactions: Object.freeze([]),
  body: Object.freeze({ width: 800, height: 120, stage: true }),
  mount: function (React, upstream, props) {

    // Return the upstream bar with its actions
    return React.createElement(upstream.HeaderGlobalBar, null, props.actions.map(function (action, index) {
      // Read the upstream icon of this action
      const Glyph = upstream.icon(action.icon);

      // Return the upstream action, with the last tooltip at the end
      return React.createElement(upstream.HeaderGlobalAction, { 'aria-label': action.label, key: index, tooltipAlignment: index === props.actions.length - 1 ? 'end' : 'center' },
        React.createElement(Glyph, { size: 20 }));
    }));
  },
  parts: Object.freeze({
    bar: Object.freeze({ upstream: '.cds--header__global', ours: 'header > div:has(button), [role="banner"] > div:has(button)', measure: 'box' }),
    actions: Object.freeze({ upstream: '.cds--header__global .cds--header__action', all: true, ours: 'header button, [role="banner"] button', measure: 'box' })
  })
});
