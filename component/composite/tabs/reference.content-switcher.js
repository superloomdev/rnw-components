// Info: ContentSwitcher measurement reference. Upstream mounts
// `ContentSwitcher` of `Switch` segments; the second reference was
// retired (batch R).

export default Object.freeze({
  kind: 'render-web',
  mount: function (React, upstream, props) {

    // Read the items, or none
    const items = Array.isArray(props.items) ? props.items : [];

    // Return the upstream switcher with its members
    return React.createElement(upstream.ContentSwitcher, {
      'aria-label': props.accessibilityLabel || 'Views',
      selectedIndex: props.defaultSelectedIndex || 0,
      size: props.size === 'lg' ? 'lg' : props.size === 'sm' ? 'sm' : 'md',
      lowContrast: props.lowContrast === true,
      onChange: function () {

        // Keep the state as it is
        return undefined;
      }
    }, items.map(function (item, index) {
      // Draw a member with only an icon
      if (item.icon !== undefined && item.text === undefined) {
        // Read the glyph at its small size
        const literal = upstream.tokens['icon.' + item.icon];
        const sized = literal !== undefined && literal.sizes !== undefined && literal.sizes['16'] !== undefined ? literal.sizes['16'] : literal;

        // Return the upstream icon member with the glyph
        return React.createElement(upstream.IconSwitch, {
          key: index,
          disabled: item.disabled === true,
          name: item.label
        }, React.createElement('svg', { viewBox: sized !== undefined ? sized.viewBox : '0 0 16 16', 'aria-hidden': true, fill: 'currentColor', width: 16, height: 16 },
          sized !== undefined && sized.children !== undefined ? sized.children.map(function (child, i) {
            // Return the path of the glyph
            return React.createElement('path', { key: i, d: child });
          }) : null));
      }

      // Return the upstream text member
      return React.createElement(upstream.Switch, {
        'aria-label': item.label,
        key: index,
        disabled: item.disabled === true,
        text: item.text
      }, item.icon !== undefined ? React.createElement('span', { style: { display: 'inline-block', width: 16, height: 16 } }) : null);
    }));
  },
  target: Object.freeze({ upstream: '.cds--content-switcher-btn:first-of-type', ours: 'div:has(> [role="tab"]):first-of-type > [role="tab"]' }),
  parts: Object.freeze({
    container: Object.freeze({ upstream: '.cds--content-switcher', ours: '[role="tablist"]', measure: 'box' }),
    segment: Object.freeze({ upstream: '.cds--content-switcher-btn:first-of-type', ours: 'div:has(> [role="tab"]):first-of-type > div:first-child', measure: 'box' }),
    label: Object.freeze({ upstream: '.cds--content-switcher--selected .cds--content-switcher__label', ours: 'div:has(> [role="tab"][aria-selected="true"]) > div:first-child [dir="auto"]', measure: 'text', optional: true }),
    slab: Object.freeze({ upstream: '.cds--content-switcher--selected', pseudo: '::after', ours: 'div:has(> [role="tab"][aria-selected="true"]) > div:first-child > div:nth-child(2)', measure: 'box', compare: ['x', 'y', 'width', 'height', 'backgroundColor'] })
  })
});
