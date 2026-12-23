// Info: ActionSheet measurement reference. The mobile upstream's drawn sheet
// (`ActionSheet/index.tsx`, `forceCustomActionSheet`) through
// react-native-web in the state's stage, its modal drawn in place by the
// page's `react-native` shim and given zero safe-area insets; ours renders
// hosted in the same cell. Each glyph is the upstream icon set's asset.

export default Object.freeze({
  kind: 'parse-rn',
  interactions: Object.freeze(['pressed']),
  body: Object.freeze({ width: 320, height: 560, stage: true }),
  oursHosted: true,
  mount: function (React, upstream, props, frame) {

    // Return the upstream sheet in a frame that holds its layer
    return React.createElement('div', { style: { height: frame.height, position: 'relative', transform: 'scale(1)', width: frame.width } },
      React.createElement(upstream.SafeAreaProvider, { initialMetrics: upstream.SAFE_AREA, style: { height: '100%' } },
        React.createElement(upstream.ActionSheet, {
          title: props.title,
          body: props.body,
          cancelButtonIndex: props.cancelButtonIndex,
          forceCustomActionSheet: true,
          fullBleed: props.fullBleed,
          open: props.open,
          items: props.items.map(function (item) {
            // Return the entry with its upstream icon
            return Object.assign({}, item, { icon: typeof item.icon === 'string' ? { icon: upstream.icon(item.icon) } : undefined });
          })
        })));
  },
  target: Object.freeze({ upstream: '[aria-label="Share"]', ours: '[data-part="option"]' }),
  parts: Object.freeze({
    sheet: Object.freeze({ upstream: 'div:has(> [aria-label="Cancel"] > [dir="auto"])', ours: '[data-part="sheet"]', measure: 'box', compare: ['x', 'y', 'width', 'height', 'backgroundColor'] }),
    textArea: Object.freeze({ upstream: 'div:has(> [aria-label="Cancel"] > [dir="auto"]) > div:first-child', ours: '[data-part="textArea"]', measure: 'box' }),
    texts: Object.freeze({ upstream: 'div:has(> [aria-label="Cancel"] > [dir="auto"]) > div:first-child > [dir="auto"]', all: true, ours: '[data-part="textArea"] > [dir="auto"]', measure: 'text' }),
    options: Object.freeze({ upstream: 'div:has(> [aria-label="Cancel"] > [dir="auto"]) > div:nth-child(2) [aria-label]', all: true, ours: '[data-part="option"]', measure: 'box' }),
    optionLabels: Object.freeze({ upstream: 'div:has(> [aria-label="Cancel"] > [dir="auto"]) > div:nth-child(2) [aria-label] > [dir="auto"]', all: true, ours: '[data-part="option"] > [dir="auto"]', measure: 'text' }),
    optionGlyphs: Object.freeze({ upstream: 'div:has(> [aria-label="Cancel"] > [dir="auto"]) > div:nth-child(2) [aria-label] svg path', all: true, ours: '[data-part="option"] svg path', measure: 'box', optional: true }),
    cancel: Object.freeze({ upstream: 'div:has(> [aria-label="Cancel"] > [dir="auto"]) > [aria-label="Cancel"]', ours: '[data-part="cancel"]', measure: 'box' }),
    cancelLabel: Object.freeze({ upstream: 'div:has(> [aria-label="Cancel"] > [dir="auto"]) > [aria-label="Cancel"] > [dir="auto"]', ours: '[data-part="cancel"] > [dir="auto"]', measure: 'text' })
  })
});
