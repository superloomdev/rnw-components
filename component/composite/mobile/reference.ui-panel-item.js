// Info: UiPanelItem measurement reference. The mobile upstream's panel item
// (`UiPanelItem/index.tsx`) through react-native-web, from the same props:
// the nested `items` are its `children`, each glyph the upstream icon set's
// asset for its semantic name.

/********************************************************************
An item's glyphs as the upstream's assets.

@param {Object} upstream - The mobile upstream
@param {Object} item     - The item's props

@return {Object} - The props with assets
*********************************************************************/
function withGlyphs (upstream, item) {

  // Return the item with its upstream icons
  return Object.assign({}, item, {
    leftIcon: typeof item.leftIcon === 'string' ? upstream.icon(item.leftIcon) : undefined,
    rightIcon: typeof item.rightIcon === 'string' ? upstream.icon(item.rightIcon) : undefined
  });

}

export default Object.freeze({
  kind: 'parse-rn',
  interactions: Object.freeze(['pressed']),
  body: Object.freeze({ width: 327 }),
  mount: function (React, upstream, props) {

    // Read the item without its nested entries
    const own = withGlyphs(upstream, props);
    delete own.items;

    // Return the upstream item with its nested entries
    return React.createElement(upstream.UiPanelItem, Object.assign(own, {
      children: Array.isArray(props.items) ? props.items.map(function (item) {
        // Return the nested entry with its icons
        return withGlyphs(upstream, item);
      }) : undefined
    }));
  },
  target: Object.freeze({ upstream: ':scope > div > [role="button"]', ours: '[data-part="row"]' }),
  parts: Object.freeze({
    rows: Object.freeze({ upstream: ':scope > div > [role="button"]', all: true, ours: '[data-part="row"], [data-part="nested"]', measure: 'box' }),
    labels: Object.freeze({ upstream: ':scope > div > [role="button"] > [dir="auto"]', all: true, ours: '[data-part="item"] [role="button"] > [dir="auto"]', measure: 'text' }),
    glyphs: Object.freeze({ upstream: ':scope > div > [role="button"] svg path', all: true, ours: '[data-part="item"] [role="button"] svg path', measure: 'box', optional: true }),
    indicator: Object.freeze({ upstream: ':scope > div > [role="button"] > div:empty', ours: '[data-part="indicator"]', measure: 'box', optional: true })
  })
});
