// Info: Toggletip member measurement reference. Each member mounts the
// upstream element the way upstream composes it. The second reference is
// `none`.

export default Object.freeze({
  kind: 'render-web',
  mount: function (React, upstream, props) {

    // Return the upstream button in the parent it needs
    return React.createElement(upstream.Toggletip, null,
      React.createElement(upstream.ToggletipButton, { label: props.buttonLabel }, (function () {
        // Read the glyph at its small size, or the only size it has
        const literal = upstream.tokens['icon.info'];
        const sized = literal.sizes && literal.sizes['16'] ? literal.sizes['16'] : literal;

        // Return the glyph as the upstream button draws it
        return React.createElement('svg', { viewBox: sized.viewBox, 'aria-hidden': true, fill: 'currentColor', width: 16, height: 16 },
          sized.paths.map(function (path, index) {
            // Draw one path of the glyph
            return React.createElement('path', { key: index, d: path.d, fillRule: path.fillRule });
          }));
      })()));
  },
  parts: Object.freeze({})
});
